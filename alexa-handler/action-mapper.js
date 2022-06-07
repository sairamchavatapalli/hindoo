const actions = require('./actions/intents');

const { YesHandler } = require('./actions/yes-handler');
const { TouchHandler } = require('./actions/touch-event');
const { OrdinalHandler } = require('./actions/ordinal-handler');
const { GoBackHandler } = require('./actions/go-back');


let actionMap = new Map();

actionMap.set('LaunchRequest', actions.LaunchHandler);
actionMap.set('MainMenuIntent', actions.MainMenuHandler);
actionMap.set('VahanaSevaIntent', actions.VahanaSevaHandler);
actionMap.set('SpecialEventsIntent', actions.SpecialEventsHandler);
actionMap.set('sundayActivitiesIntent', actions.SundayActivitiesHandler);
actionMap.set('activityInfoIntent', actions.SundayActivitieInfoHandler);
actionMap.set('AMAZON.NoIntent', actions.NoHandler);
actionMap.set('AMAZON.YesIntent', YesHandler);
actionMap.set('OrdinalIntent', OrdinalHandler);
actionMap.set('GoBackIntent', GoBackHandler);
actionMap.set('AMAZON.CancelIntent', actions.CancelAndStopHandler);
actionMap.set('AMAZON.StopIntent', actions.CancelAndStopHandler);
actionMap.set('AMAZON.HelpIntent', actions.HelpHandler);
actionMap.set('AMAZON.RepeatIntent', actions.RepeatHandler);
actionMap.set('AMAZON.NoIntent', actions.NoHandler);
actionMap.set('AMAZON.YesIntent', YesHandler);
actionMap.set('AMAZON.FallbackIntent', actions.FallbackHandler);
actionMap.set('Alexa.Presentation.APL.UserEvent', TouchHandler)

module.exports = actionMap