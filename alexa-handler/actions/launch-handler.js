

const LaunchHandler = async (handlerInput) => {
    let { responseBuilder } = handlerInput;

    let text = `Namaskaram, welcome to Hindu Temple. Hindu Temple of Atlanta has been a
    pillar of the Southeast USA Hindu community for the past 30 years. Help us
    continue to serve the spiritual needs of our community, inspire and educate our
    youth, and do our part. Would you like to hear the menu option?`

    return responseBuilder
        .speak(text)
        .reprompt(text)
        .getResponse();
}



module.exports = {
    LaunchHandler
}