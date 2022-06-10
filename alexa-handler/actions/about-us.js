const aplResponse = require('../apl-response');
const GC = require('../constants.json');

const AboutUsHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let text = `Choose one of the following categories to better know about us`;
    let repromptText = ' Which one would you like to choose?'
    let aboutUsData = GC.DATA.ABOUT_US

    let length = aboutUsData.list.length

    let listItems = []
    let speechText = text + `<break time = '0.15s'/>`

    aboutUsData.list.forEach((item, i) => {
        if (i === length - 1) speechText += `and ${item.name}.`;
        else speechText += `${item.name}, `;

        listItems.push({
            ordinalNumber: i + 1,
            primaryText: "<speak>" + item.name + "</speak>",
            primaryAction: [
                {
                    "type": "SendEvent",
                    "arguments": [item.id]
                }
            ]
        })
    })

    if (handlerInput.hasAplSupport) {

        let data = {
            title: aboutUsData.title,
            hintText: aboutUsData.list[0].name,
            backgroundImage: "https://tech-alpha-sai.s3.amazonaws.com/images/bgImages/about-us-bg.jfif",
            listItems,
            // headerBackButton: true,
            count: listItems.length,
            listTitle: text
        }
        aplResponse.buildListRes(responseBuilder, data)
        speechText = ''
    }
    else speechText += repromptText

    contexts.unshift(GC.CONTEXTS.ABOUT_US);

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse()
}

module.exports = {
    AboutUsHandler
}