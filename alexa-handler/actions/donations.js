const aplResponse = require('../apl-response');
const GC = require('../constants.json');


const DonationHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `Thank you for being contributing, We have <break time = '0.15s'/>`;
    let repromptText = ' Is there anything else i can help you?'

    let donationData = GC.DATA.DONATIONS

    let length = donationData.list.length

    let listItems = []

    donationData.list.forEach((item, i) => {
        if (i === length - 1) speechText += `and ${item.name}.`;
        else speechText += `${item.name}, `;

        listItems.push({
            primaryText: item.name,
            secondaryText: item.cost,
            imageUrl: item.imageUrl,
            imageAspectRatio: 'round'
            // primaryAction: [
            //     {
            //         "type": "SendEvent",
            //         "arguments": [item.id]
            //     }
            // ]
        })
    })

    speechText += ` please visit <sub alias="hindutempleofatlanta.com slash collections slash donate facilities">https://www.hindutempleofatlanta.com/collections/donate</sub> to donate. ${repromptText}`

    if (handlerInput.hasAplSupport) {

        let data = {
            title: donationData.title,
            hintText: 'Go Back',
            backgroundImage: "https://hindoo.s3.amazonaws.com/images/intro-bg3.jpg",
            listItems,

            // headerBackButton: true
        }
        aplResponse.buildListImgHorRes(responseBuilder, data)
    }

    contexts.unshift(GC.CONTEXTS.DONATIONS);

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse()
}



module.exports = {
    DonationHandler
}