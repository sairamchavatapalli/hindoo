const GC = require('../constants.json')
const aplResponse = require('../apl-response')


const VahanaSevaHandler = (handlerInput) => {
    let { responseBuilder, attributesManager } = handlerInput;
    const sessionAttributes = attributesManager.getSessionAttributes();

    let contexts = sessionAttributes.contexts || []

    let text = `Vahana Seva is an integral part of the celebrations of Brahmotsavam for Sri Venkateswara, Lord Shiva and on certain special occasions like Shree Seeta Rama Kalyanam, Ganesha Chaturdhi etc.. This is an unique opportunity for Vahana sponsors to avail the honor and blessings during the day of their Vahana Seva. This special privilege will be received by all sponsors every year during Brahmotsavam celebrations for lifetime.
    If you would like to sponsor please visit on our website on https://hindutempleofatlanta.com/pages/vahana-seva.`

    let speechText = `Vahana Seva is an integral part of the celebrations of Brahmotsavam for Sri Venkateswara, Lord Shiva and on certain special occasions like Shree Seeta Rama Kalyanam, Ganesha Chaturdhi etc.. This is an unique opportunity for Vahana sponsors to avail the honor and blessings during the day of their Vahana Seva. This special privilege will be received by all sponsors every year during Brahmotsavam celebrations for lifetime. If you would like to sponsor please visit on our website on <sub alias="hindutempleofatlanta.com slash pages slash vahana-seva">https://hindutempleofatlanta.com/pages/vahana-seva</sub>.`

    let repromptText = " What else i can do now?";

    if (handlerInput.hasAplSupport) {
        let data = {
            backgroundImage: "https://hindoo.s3.amazonaws.com/images//black-bg.jpg",
            title: "VAHANA SEVA",
            image: "https://hindoo.s3.amazonaws.com/images/Gaja_Vahana.png",
            primaryText: text,
            ssmlText: speechText,
            hintText: `Show Sponsorship Options`
        }
        aplResponse.buildBodyRes(responseBuilder, data)
        speechText = ''
    }

    contexts.unshift(GC.CONTEXTS.SHOW_VAHANA_SEVA);

    sessionAttributes.contexts = contexts;
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse();
}

module.exports = {
    VahanaSevaHandler
}