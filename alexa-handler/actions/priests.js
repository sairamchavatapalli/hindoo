
const GC = require('../constants.json');
const aplResponse = require('../apl-response');

const PriestHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;
    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || [];


    let speechText = 'Here are our priests. '
    let repromptText = " What can i help you next?";
    let priestList = GC.DATA.PRIESTS;
    const length = priestList.list.length
    let listItems = [];

    priestList.list.forEach((item, i) => {
        if (i === length - 1) speechText += `and ${item.name}.`;
        else speechText += `${item.name}, `;
        listItems.push(
            {
                primaryText: item.name,
                secondaryText: item.email,
                providerText: item.role,
                imageSource: item.imageUrl
            }
        )
    })
    if (handlerInput.hasAplSupport) {
        let data = {
            title: priestList.title,
            listItems
        }
        aplResponse.buildGridRes(responseBuilder, data);

    }
    contexts.unshift(GC.CONTEXTS.PRIESTS)
    sessionAttributes.contexts = contexts
    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse()
}



module.exports = {
    PriestHandler
}

