const GC = require('../constants.json');
const aplResponse = require('../apl-response')
const { getValueBySlot } = require('../commonFun')

const SundayActivitiesHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `Sure, we have <break time = '0.15s'/>`;
    let repromptText = ' Pick one to get details?'

    let sundayActivitiesData = GC.DATA.SUNDAY_ACTIVITIES

    let length = sundayActivitiesData.list.length

    let listItems = []

    sundayActivitiesData.list.forEach((item, i) => {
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
            title: sundayActivitiesData.title,
            hintText: sundayActivitiesData.list[0].name,
            backgroundImage: "https://tech-alpha-sai.s3.amazonaws.com/images/bgImages/about-us-bg.jfif",
            listItems,
            count: listItems.length,
            listTitle: `Please find the sunday activities. Select one to know more.`
        }
        console.log('data', data)
        aplResponse.buildListRes(responseBuilder, data)
        speechText = ''
    }
    else speechText += repromptText

    contexts.unshift(GC.CONTEXTS.SUNDAY_ACTIVITIES);

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)


    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse()

}

const SundayActivitieInfoHandler = (handlerInput) => {
    const { requestEnvelope, Alexa, responseBuilder } = handlerInput;
    let speechText = `Sorry, I didn't get that. Can you repeat that?`

    let activitySlot = Alexa.getSlot(requestEnvelope, 'activityName');
    console.log('activitySlot', activitySlot);

    let activityName = getValueBySlot(activitySlot);
    console.log('activityName', activityName)
    if (activityName) return displayActivityInfo(handlerInput, activityName)
    return responseBuilder
        .speak(speechText)
        .reprompt(speechText)
        .getResponse()

}

const displayActivityInfo = (handlerInput, activityName) => {
    let { responseBuilder, attributesManager } = handlerInput;
    const sessionAttributes = attributesManager.getSessionAttributes();

    let contexts = sessionAttributes.contexts || []

    let speechText = ``;
    let repromptText = ' What else i can do next?'
    let activityData = GC.DATA.SUNDAY_ACTIVITIES.list

    let activityFound = activityData.find(data => data.id === activityName);
    if (!activityFound) speechText = `Sorry, ${activityName} is not found. Please try say sunday activities to see the activites` + repromptText
    else {
        const htmlText = `The cost for ${activityFound.name} is ${activityFound.cost}. <br><br> To enroll please visit https://hindutempleofatlanta.com/pages/sundayactivities. <br><br> For enquiries, please contact ${activityFound.contact} on ${activityFound.email}`
        const ssmlText = `The cost for ${activityFound.name} is ${activityFound.cost}. To enroll please visit  <sub alias="hindutempleofatlanta.com slash pages slash sunday activities">https://hindutempleofatlanta.com/pages/sundayactivities</sub>. For enquiries, please contact ${activityFound.contact} on ${activityFound.email}`
        if (handlerInput.hasAplSupport) {

            let data = {
                bgImg: "https://d2o906d8ln7ui1.cloudfront.net/images/templates_v3/gridlist/GridListBackground_Light.png",
                title: activityFound.name,
                text: htmlText,
                ssmlText: ssmlText,
                hintText: `Go Back`

            }
            aplResponse.buildTextRes(responseBuilder, data)
            speechText = ''
        }
        else speechText = ssmlText + repromptText
        contexts.unshift(GC.CONTEXTS.ACTIVITY_INFO);

    }
    sessionAttributes.contexts = contexts;
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse();
}


module.exports = {
    SundayActivitiesHandler,
    SundayActivitieInfoHandler,
    displayActivityInfo
}