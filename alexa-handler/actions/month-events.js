const moment = require('moment-timezone')

const GC = require('../constants.json');
const aplResponse = require('../apl-response')

const { getValueBySlot, getEventsFromBucket, getEventFromLocal } = require('../commonFun');


const showEventByDateAndMonth = async (handlerInput, month, date) => {
    const { responseBuilder, attributesManager } = handlerInput
    let speechText = 'We have  ';
    let repromptText = ''
    date = date.length == 1 ? `0${date}` : date
    let sessionAttributes = attributesManager.getSessionAttributes()
    let contexts = sessionAttributes.contexts || []
    let eventData = await getEventFromLocal();
    let eventsList = eventData.filter(eventData => eventData.Month === month && eventData.Date === date)
    if (eventsList.length > 0) {
        const listItems = [];
        eventsList.forEach((data, i) => {
            if (i === eventsList.length - 1) speechText += `and ${data.Name}.`;
            else speechText += `${data.Name}, `;
            listItems.push({
                date: `${data.Month} ${data.Date}, ${data.Day}`,
                time: data.Time,
                name: data.Name,
            })
        })
        if (handlerInput.hasAplSupport) {
            let data = {
                title: 'MONTH EVENTS',
                listItems,
                count: listItems.length
            }
            aplResponse.buildPageRes(responseBuilder, data);

        }
        contexts.unshift(GC.CONTEXTS.MONTH_EVENTS)
        sessionAttributes.contexts = contexts
    }
    else {
        speechText = `Sorry, there are not events on the provided date. Please change the date or visit our webisite `;
        speechText += repromptText
    }
    delete sessionAttributes.eventData
    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse()
}

const askForDate = (handlerInput) => {
    const { attributesManager, responseBuilder } = handlerInput
    let speechText = `Please provide a specific date to see the events.`;
    let repromptText = 'Please provide a date?'
    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []
    if (handlerInput.hasAplSupport) {
        let curMonthStr = `On ${moment().format('MMMM')} ${moment().format('Do')}`;
        let data = {

            bgImg: "https://tech-alpha-sai.s3.amazonaws.com/images/bgImages/about-us-bg.jfif",
            text: speechText,
            hintText: curMonthStr,

        }
        aplResponse.buildTextRes(responseBuilder, data)
        speechText = ''
    }
    contexts.unshift(GC.CONTEXTS.MONTH_EVENTS)

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText
    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse()
}

const EventsHandler = (handlerInput) => {
    const { attributesManager, requestEnvelope, Alexa } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let eventsData = sessionAttributes.eventData || {}

    let date_number = Alexa.getSlotValue(requestEnvelope, 'date_number');
    let date_ordinal = Alexa.getSlotValue(requestEnvelope, 'date_ordinal');
    let month = Alexa.getSlotValue(requestEnvelope, 'month') || moment().format('MMMM');

    let finalDate = date_number || date_ordinal || eventsData.date


    eventsData.date = finalDate;

    sessionAttributes.eventData = eventsData
    attributesManager.setSessionAttributes(sessionAttributes);
    if (finalDate) eventsData.date = finalDate;
    else {
        return askForDate(handlerInput)
    }
    month = month.toLowerCase();
    eventsData.month = month;

    return showEventByDateAndMonth(handlerInput, month, finalDate)

}

module.exports = {
    EventsHandler,
    askForDate
}