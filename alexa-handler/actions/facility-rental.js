const GC = require('../constants.json');
const aplResponse = require('../apl-response')
const { getValueBySlot } = require('../commonFun')

const FacilityRentalHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `The Hindu Temple of Atlanta offers different facilities to suit your needs. Most of our facilities can host up to 350 guests. <break time = '0.15s'/>`;
    let repromptText = ' Choose one which suits you?'

    let facilityData = GC.DATA.FACILITY_RENTAL

    let length = facilityData.list.length

    let listItems = []

    facilityData.list.forEach((item, i) => {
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
            title: facilityData.title,
            hintText: facilityData.list[0].name,
            backgroundImage: "https://tech-alpha-sai.s3.amazonaws.com/images/bgImages/about-us-bg.jfif",
            listItems,
            count: listItems.length,
            listTitle: `Hindu Temple of Atlanta offers different facilities, Pick one which suit your needs.`
        }

        aplResponse.buildListRes(responseBuilder, data)
        speechText = ''
    }
    else speechText += repromptText

    contexts.unshift(GC.CONTEXTS.FACILITY_RENTAL);

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)


    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse()

}

const FacilityRentalInfoHandler = (handlerInput) => {
    const { requestEnvelope, Alexa, responseBuilder } = handlerInput;
    let speechText = `Sorry, I didn't get that. Can you repeat that?`

    let facilitySlot = Alexa.getSlot(requestEnvelope, 'facilityName');

    let facilityName = getValueBySlot(facilitySlot);
    console.log('facilityName', facilityName)
    if (facilityName) return displayRentalInfo(handlerInput, facilityName)
    return responseBuilder
        .speak(speechText)
        .reprompt(speechText)
        .getResponse()

}

const displayRentalInfo = (handlerInput, facilityName) => {
    let { responseBuilder, attributesManager } = handlerInput;
    const sessionAttributes = attributesManager.getSessionAttributes();

    let contexts = sessionAttributes.contexts || []

    let speechText = ``;
    let repromptText = ' How can i help you more?'
    let facilityData = GC.DATA.FACILITY_RENTAL.list

    let facilityFound = facilityData.find(data => data.id === facilityName);
    if (!facilityFound) speechText = `Sorry, ${facilityName} is not found. Please try say sunday activities to see the activites` + repromptText
    else {
        const htmlText = `${facilityFound.speechText}. <br><br> To get more details please visit https://www.hindutempleofatlanta.com/pages/facilities. <br><br> For Booking, please contact on ${facilityFound.email}`
        const ssmlText = `${facilityFound.speechText}. To get more details please visit  <sub alias="hindutempleofatlanta.com slash pages slash sunday facilities">https://hindutempleofatlanta.com/pages/facilities</sub>. For Booking, please contact on ${facilityFound.email}`
        if (handlerInput.hasAplSupport) {

            let data = {
                bgImg: "https://d2o906d8ln7ui1.cloudfront.net/images/templates_v3/gridlist/GridListBackground_Light.png",
                title: facilityFound.name,
                text: htmlText,
                ssmlText: ssmlText,
                hintText: `Go Back`
            }
            aplResponse.buildTextRes(responseBuilder, data)
            speechText = ''
        }
        else speechText = ssmlText + repromptText
        contexts.unshift(GC.CONTEXTS.FACILITY_INFO);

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
    FacilityRentalHandler,
    FacilityRentalInfoHandler,
    displayRentalInfo
}