const { getValueBySlot } = require('../commonFun');
const { playMedia, displayMediaList } = require('./audio-helper')

const AudioHandler = (handlerInput) => {
    const { requestEnvelope, Alexa } = handlerInput;

    const audioSlot = Alexa.getSlot(requestEnvelope, 'audio');
    const audio = getValueBySlot(audioSlot);

    if (audio) return playMedia(handlerInput, audio)
    else return displayMediaList(handlerInput)
}



module.exports = {
    AudioHandler
}

