const intents = require('./intents');
const GC = require('../constants.json')

const NoHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `Thank you for using hindu temple of atlanta. Have a great day!`;

    // if (contexts.length > 0) {
    //     let curContext = contexts[0];
    //     if (curContext === GC.CONTEXTS.SHOW_MENU) speechText = 'What else i can do for you?'
    // }

    return responseBuilder
        .speak(speechText)
        .withShouldEndSession(true)
        .getResponse();
}

module.exports = {
    NoHandler
}