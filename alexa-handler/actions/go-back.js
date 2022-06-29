const intents = require('./intents');
const GC = require('../constants.json')

const GoBackHandler = (handlerInput, arguments) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []
    let repromptText = ' What do you want to do';
    let speechText = `Sorry, The command not available for this screen. Please try some other or say "help" for help!`;

    if (contexts.length > 0) {
        let curContext = contexts[0];
        if (curContext === GC.CONTEXTS.SHOW_VAHANA_SEVA || curContext === GC.CONTEXTS.SPECIAL_EVENTS || curContext === GC.CONTEXTS.SUNDAY_ACTIVITIES || curContext === GC.CONTEXTS.FACILITY_RENTAL || curContext === GC.CONTEXTS.DONATIONS || curContext === GC.CONTEXTS.ABOUT_US || curContext === GC.CONTEXTS.POOJA_MATERIALS || curContext === GC.CONTEXTS.MONTH_EVENTS) return intents.MainMenuHandler(handlerInput);
        else if (curContext === GC.CONTEXTS.ACTIVITY_INFO) return intents.SundayActivitiesHandler(handlerInput);
        else if (curContext === GC.CONTEXTS.FACILITY_INFO) return intents.FacilityRentalHandler(handlerInput);
        else if (curContext === GC.CONTEXTS.DEITIES || curContext === GC.CONTEXTS.PRIESTS) return intents.AboutUsHandler(handlerInput);

    }

    speechText += repromptText

    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse()
}

module.exports = {
    GoBackHandler
}