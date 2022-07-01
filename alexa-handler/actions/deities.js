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
        let deitiesName = temple.list.join(", ");
        if (i === length - 1) {
            speechText += ` and ${temple.name} with deities ${deitiesName}. `;
            text += ` and ${temple.name} with deities ${deitiesName}. <br><br> `
        }
        else {
            speechText += ` ${temple.name} with deities ${deitiesName}. `;
            text += ` ${temple.name} with deities ${deitiesName}. <br><br> `
        }
    })

    if (handlerInput.hasAplSupport) {
        let data = {
            bgImg: "https://d2o906d8ln7ui1.cloudfront.net/images/templates_v3/gridlist/GridListBackground_Light.png",
            title: deitiesData.title,
            text: text,
            ssmlText: speechText,
            hintText: `Show Priests`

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