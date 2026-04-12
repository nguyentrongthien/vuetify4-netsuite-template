/**
 * @author Tim Nguyen
 * @description NetSuite - Customer Master List
 * @NApiVersion 2.1
 * @NScriptType MapReduceScript
 * @created 06/03/2026
 *
 * Should be scheduled to run at 2AM AEST every day.
 */
import {getEmployeesByFilters} from 'netsuite-shared-modules';

let NS_MODULES = {};

const moduleNames = ['render', 'file', 'runtime', 'search', 'record', 'url', 'format', 'email', 'task', 'log', 'https'];
const campaignTemplateId = '256'; // https://1048144.app.netsuite.com/app/common/custom/custrecordentry.nl?id=256&rectype=417

// eslint-disable-next-line no-undef
define(moduleNames.map(item => 'N/' + item), (...args) => {
    for (let [index, moduleName] of moduleNames.entries())
        NS_MODULES[moduleName] = args[index];

    function getInputData() { // Processor should run at the early hour of the day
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
