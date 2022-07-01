const GC = require('../constants.json')
const aplResponse = require('../apl-response')


const CommitteHandler = (handlerInput) => {
    let { responseBuilder, attributesManager } = handlerInput;
    const sessionAttributes = attributesManager.getSessionAttributes();

    let contexts = sessionAttributes.contexts || []

    let speechText = `We have`

    let repromptText = " How can i help you next?";

    const committesData = GC.DATA.COMMITTES;
    const length = committesData.list.length

    committesData.list.forEach((item, i) => {
        if (i === length - 1) speechText += `and ${item.name}.`;
        else speechText += `${item.name}, `;
    })

    speechText += ' Please visit our website to know more about our members, committes, trustees and our presidents.'

    if (handlerInput.hasAplSupport) {
        let data = {
            bgImg: "https://hindoo.s3.amazonaws.com/images/intro-bg1.png",
            title: committesData.title,
            text: speechText,
            ssmlText: speechText,
            hintText: `Show Deities`

        }
        aplResponse.buildTextRes(responseBuilder, data)
        speechText = ''
    }

    contexts.unshift(GC.CONTEXTS.COMMITTES);

    sessionAttributes.contexts = contexts;
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse();
}

module.exports = {
    CommitteHandler
}