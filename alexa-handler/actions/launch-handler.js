const GC = require('../constants.json')
const aplResponse = require('../apl-response')


const LaunchHandler = (handlerInput) => {
    let { responseBuilder, attributesManager } = handlerInput;
    const sessionAttributes = attributesManager.getSessionAttributes();

    let contexts = sessionAttributes.contexts || []

    let text = `Namaskaram, welcome to Hindu Temple. Hindu Temple of Atlanta has been a
    pillar of the Southeast USA Hindu community for the past 30 years. Help us
    continue to serve the spiritual needs of our community, inspire and educate our
    youth, and do our part. Would you like to hear the menu option?`

    let speechText = `Namaskaram, welcome to Hindu Temple. Hindu Temple of Atlanta has been a
    pillar of the Southeast USA Hindu community for the past 30 years. Help us
    continue to serve the spiritual needs of our community, inspire and educate our
    youth, and do our part. Would you like to hear the menu option?`

    let repromptText = " Would you like to hear the menu option?";

    if (handlerInput.hasAplSupport) {
        let data = {
            bgImg: "https://hindoo.s3.amazonaws.com/images/background-plain3.jpg",
            title: "Hindu Temple of Atlanta",
            text: text,
            ssmlText: speechText,
            hintText: `Show Main Menu`

        }
        aplResponse.buildTextRes(responseBuilder, data)
        speechText = ''
    }

    contexts.unshift(GC.CONTEXTS.SHOW_MENU);

    sessionAttributes.contexts = contexts;
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse();
}

module.exports = {
    LaunchHandler
}