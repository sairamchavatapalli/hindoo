const GC = require('../constants.json')
const aplResponse = require('../apl-response')


const DeitiesHandler = (handlerInput) => {
    let { responseBuilder, attributesManager } = handlerInput;
    const sessionAttributes = attributesManager.getSessionAttributes();

    let contexts = sessionAttributes.contexts || []

    let speechText = `Well, we have`
    let text = `Well, we have`

    let repromptText = " How can i help you next?";

    const deitiesData = GC.DATA.DEITIES;
    const length = deitiesData.temples.length

    deitiesData.temples.forEach((temple, i) => {
        let deitiesName = temple.list.splice(3);
        if (i === length - 1) {
            speechText += ` and ${temple.name} with deities ${deitiesName.join()}. `;
            text += ` and ${temple.name} with deities ${deitiesName.join()}. <br><br> `
        }

        speechText += ` ${temple.name} with deities ${deitiesName.join()}. `;
        text += ` ${temple.name} with deities ${deitiesName.join()}. <br><br> `
    })

    if (handlerInput.hasAplSupport) {
        let data = {
            bgImg: "https://hindoo.s3.amazonaws.com/images/intro-bg1.png",
            title: deitiesData.title,
            text: text,
            ssmlText: speechText,
            hintText: `Go Back`

        }
        aplResponse.buildTextRes(responseBuilder, data)
        speechText = ''
    }

    contexts.unshift(GC.CONTEXTS.DEITIES);

    sessionAttributes.contexts = contexts;
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse();
}

module.exports = {
    DeitiesHandler
}