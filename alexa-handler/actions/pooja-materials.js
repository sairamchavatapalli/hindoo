const GC = require('../constants.json')
const aplResponse = require('../apl-response')


const PoojMaterialsHandler = (handlerInput) => {
    let { responseBuilder, attributesManager } = handlerInput;
    const sessionAttributes = attributesManager.getSessionAttributes();

    let contexts = sessionAttributes.contexts || []


    let text = `Non perishable pooja samagri can be procured from the temple directly. You can reserve the kit while booking for the Priest Services. Priest will bring the items or you can pick up the kit prior to the service date.`
    let speechText = `Non perishable pooja samagri can be procured from the temple directly. You can reserve the kit while booking for the Priest Services. Priest will bring the items or you can pick up the kit prior to the service date. Please visit our website for materials list.`
    let repromptText = " What can i help you next?";

    if (handlerInput.hasAplSupport) {
        let data = {
            bgImg: "https://hindoo.s3.amazonaws.com/images/intro-bg1.png",
            title: "Hindu Temple of Atlanta",
            text: text,
            ssmlText: speechText,
            hintText: `Show priests`

        }
        aplResponse.buildTextRes(responseBuilder, data)
        speechText = ''
    }

    contexts.unshift(GC.CONTEXTS.POOJA_MATERIALS);

    sessionAttributes.contexts = contexts;
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse();
}

module.exports = {
    PoojMaterialsHandler
}