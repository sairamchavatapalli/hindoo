const aplResponse = require('../apl-response');
const GC = require('../constants.json');


const SpecialEventsHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `Ok, Here are special events <break time = '0.15s'/>`;
    let repromptText = ' How can i help you next?'

    let specialEventsData = GC.DATA.SPECIAL_EVENTS

    let length = specialEventsData.list.length

    let listItems = []

    specialEventsData.list.forEach((item, i) => {
        if (i === length - 1) speechText += `and ${item.name}.`;
        else speechText += `${item.name}, `;

        listItems.push({
            primaryText: item.name,
            secondaryText: item.type,
            imageUrl: item.imageUrl,
            imageAspectRatio: 'standard_landscape'
            // primaryAction: [
            //     {
            //         "type": "SendEvent",
            //         "arguments": [item.id]
            //     }
            // ]
        })
    })

    speechText += repromptText

    if (handlerInput.hasAplSupport) {

        let data = {
            title: specialEventsData.title,
            hintText: 'Main Menu',
            backgroundImage: "https://hindoo.s3.amazonaws.com/images/background-plain4.jpg",
            listItems,

            // headerBackButton: true
        }
        aplResponse.buildListImgHorRes(responseBuilder, data)
    }

    contexts.unshift(GC.CONTEXTS.SPECIAL_EVENTS);

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse()
}



module.exports = {
    SpecialEventsHandler
}