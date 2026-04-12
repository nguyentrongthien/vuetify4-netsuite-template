/**
 * @author {author_name}
 * @description Map/Reduce script of the project {project_name}
 * @NApiVersion 2.1
 * @NScriptType MapReduceScript
 * @created {date}
 */

let NS_MODULES = {};

const moduleNames = ['render', 'file', 'runtime', 'search', 'record', 'url', 'format', 'email', 'task', 'log', 'https'];

// eslint-disable-next-line no-undef
define(moduleNames.map(item => 'N/' + item), (...args) => {
    for (let [index, moduleName] of moduleNames.entries())
        NS_MODULES[moduleName] = args[index];

    function getInputData() {
        const mapStageTasks = {};

        NS_MODULES.log.debug('getInputData', mapStageTasks);

        return mapStageTasks;
    }

    function reduce(context) {

    }

    function summarize(context) {
        _.handleErrorIfAny(context);

        NS_MODULES.log.debug('summarize', 'done')
    }

    return {
        getInputData,
        // map,
        reduce,
        summarize
    };
});

const _ = {
    handleErrorIfAny(summary) {
        let inputSummary = summary['inputSummary'];
        let mapSummary = summary['mapSummary'];
        let reduceSummary = summary['reduceSummary'];

        if (inputSummary.error)
            NS_MODULES.log.debug('INPUT_STAGE_FAILED', `${inputSummary.error}`)

        mapSummary.errors.iterator().each(function(key, value){
            NS_MODULES.log.debug(`MAP_STAGE_KEY_${key}_FAILED`, `Error was: ${JSON.parse(value + '').message}`)
            return true;
        });

        reduceSummary.errors.iterator().each(function(key, value){
            NS_MODULES.log.debug(`REDUCE_STAGE_KEY_${key}_FAILED`, `Error was: ${JSON.parse(value + '').message}`)
            return true;
        });
    },
}
