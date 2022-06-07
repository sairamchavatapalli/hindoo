const GC = require('../constants.json')

const HelpHandler = (handlerInput) => {

    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();

    let speechText = `The tech alpharetta Alexa skill gives you latest updates about events.
    Here you can know about us, mentors, our member and more. Please try say "Alexa open main menu"
    to see our menu.`
    let repromptText = ' What do you want to do';

    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes);
    speechText += repromptText

    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse()

}

module.exports = {
    HelpHandler
}
