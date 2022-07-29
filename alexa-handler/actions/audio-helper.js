const GC = require('../constants.json');
const aplResponse = require('../apl-response');


const playMedia = (handlerInput, media, offsetInMilliseconds = 0) => {
    let { responseBuilder, attributesManager } = handlerInput;
    let speechText = ''
    let audioList = GC.DATA.AUDIO_LIST.list;
    let audioFound = audioList.find(item => item.id === media);
    if (handlerInput.hasAudioPlayerSupport) {
        speechText = `Playing ${audioFound.name}`
        responseBuilder.addAudioPlayerPlayDirective('REPLACE_ALL', audioFound.audioUrl, audioFound.id, offsetInMilliseconds, null, { title: audioFound.name });
    }
    else speechText = `Sorry, device doesn't support to play audios. Please try this on supported devices.`
    let isPlayBackReq = handlerInput.requestEnvelope.request.type.startsWith('PlaybackController.');
    if (!isPlayBackReq) responseBuilder.speak(speechText)
    return responseBuilder.getResponse()
}

const displayMediaList = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `Well, we have <break time = '0.15s'/>`;
    let repromptText = ' Choose one to know more.'

    let audioData = GC.DATA.AUDIO_LIST

    let length = audioData.list.length

    let listItems = []

    audioData.list.forEach((item, i) => {
        if (i === length - 1) speechText += `and ${item.name}.`;
        else speechText += `${item.name}, `;

        listItems.push({
            ordinalNumber: i + 1,
            primaryText: "<speak>" + item.name + "</speak>",
            primaryAction: [
                {
                    "type": "SendEvent",
                    "arguments": [item.id]
                }
            ]
        })
    })

    if (handlerInput.hasAplSupport) {

        let data = {
            title: audioData.title,
            hintText: audioData.list[0].name,
            backgroundImage: "https://hindoo.s3.amazonaws.com/images/background-plain2.jpg",
            listItems,
            count: listItems.length,
            listTitle: `Here are the audios.`
        }
        aplResponse.buildListRes(responseBuilder, data)
        speechText = ''
    }
    else speechText += repromptText

    contexts.unshift(GC.CONTEXTS.AUDIO_MENU);

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse()
}

const handlePreviousNextMedia = (handlerInput, curMediaId, type) => {
    const { responseBuilder } = handlerInput

    let mediaList = GC.DATA.AUDIO_LIST.list;
    let index = mediaList.findIndex(item => item.id === curMediaId);
    let mediaIndex = 0, speechText;
    if (type === 'nextMedia') {
        if (mediaList.length - 1 === index) speechText = 'You have reached end of the playlist. What can I do now?'
        else mediaIndex = index + 1
    }
    else if (type === 'previousMedia') {
        if (index === 0) speechText = 'You have reached the start of the playlist. What can I do now?'
        mediaIndex = index - 1
    }
    if (speechText) {
        return responseBuilder
            .addAudioPlayerStopDirective()
            .speak(speechText)
            .getResponse()
    }
    else {
        let mediaData = mediaList[mediaIndex]
        return playMedia(handlerInput, mediaData.id)
    }
}

const PauseMediaHandler = (handlerInput) => {
    const { responseBuilder } = handlerInput

    let speechText = `Playback stopped. You can say "main menu" to retrun back to menu`
    return responseBuilder
        .addAudioPlayerStopDirective()
        .speak(speechText)
        .reprompt(`You can say "main menu" to retrun back to menu`)
        .getResponse();


}

const ResumeMediaHandler = async (handlerInput) => {
    const { requestEnvelope } = handlerInput


    let playbackInfo = requestEnvelope.context.AudioPlayer;
    if (playbackInfo) return playMedia(handlerInput, playbackInfo.token, playbackInfo.offsetInMilliseconds)

}

const NextMediaHandler = (handlerInput) => {
    let { responseBuilder, attributesManager, requestEnvelope } = handlerInput;
    let speechText = `Sorry, Threre are no next media to play. Please say "open main menu" to return back to menu`

    let playbackInfo = requestEnvelope.context.AudioPlayer;
    if (playbackInfo) {
        return handlePreviousNextMedia(handlerInput, playbackInfo.token, "nextMedia");
    }

    return responseBuilder
        .speak(speechText)
        //.reprompt(speechText)
        .getResponse()
}

const PreviousMediaHandler = async (handlerInput) => {
    let { responseBuilder, attributesManager, requestEnvelope } = handlerInput;
    let speechText = `Sorry, Threre are no previous media to play. Please say "open main menu" to return back to menu`

    let playbackInfo = requestEnvelope.context.AudioPlayer;
    if (playbackInfo) {
        return handlePreviousNextMedia(handlerInput, playbackInfo.token, "previousMedia");
    }

    return responseBuilder
        .speak(speechText)
        .reprompt(speechText)
        .getResponse()
}

const StartOverMediaHandler = async (handlerInput) => {
    const { responseBuilder, requestEnvelope } = handlerInput

    let playbackInfo = requestEnvelope.context.AudioPlayer;
    if (playbackInfo) return playMedia(handlerInput, playbackInfo.token, 0)

}

const AudioPlayerEventHandler = async (handlerInput) => {
    const { requestEnvelope, responseBuilder, attributesManager } = handlerInput
    //const persistentAttributes =  await attributesManager.getPersistentAttributes();
    // let playbackInfo = persistentAttributes.playbackInfo || {}
    const audioPlayerEventName = requestEnvelope.request.type.split('.')[1];
    console.log('audioPlayerEventName', audioPlayerEventName)
    switch (audioPlayerEventName) {
        case 'PlaybackStarted':
        case 'PlaybackFinished':
        case 'PlaybackStopped':
        case 'PlaybackNearlyFinished':
            break;
        case 'PlaybackFailed':
            console.log('Playback Failed : %j', requestEnvelope.request.error);
            return;
        default:
            throw new Error('Should never reach here!');
    }

    return responseBuilder.getResponse();
}
const PlaybackControllerHandler = (handlerInput) => {
    const { requestEnvelope, responseBuilder } = handlerInput
    const controllerName = requestEnvelope.request.type.split('.')[1];
    console.log('controllerName', controllerName)
    switch (controllerName) {
        case 'PlayCommandIssued': return ResumeMediaHandler(handlerInput)
        case 'NextCommandIssued': return NextMediaHandler(handlerInput)
        case 'PreviousCommandIssued': return PreviousMediaHandler(handlerInput)
        default:
            throw new Error('Should never reach here!');
    }
}

const UnSupportedMediaCommandHandler = (handlerInput) => {
    return handlerInput.responseBuilder
        .speak('Sorry, this skill currently not support this command.')
        .getResponse();
}


module.exports = {
    displayMediaList, playMedia,
    ResumeMediaHandler, PauseMediaHandler, StartOverMediaHandler,
    NextMediaHandler, PreviousMediaHandler, handlePreviousNextMedia,
    AudioPlayerEventHandler, PlaybackControllerHandler, UnSupportedMediaCommandHandler
}
