const CancelAndStopHandler = (handlerInput) => {
    const { responseBuilder } = handlerInput
    let speechText = "Thank you for coming to Tech alpharetta. Have a great day!";
    return responseBuilder
            .speak(speechText)
            .withShouldEndSession(true)
            .getResponse();
}

module.exports = {
    CancelAndStopHandler
}
