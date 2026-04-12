import { themeQuartz } from 'ag-grid-community';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';

// Register all Community features
ModuleRegistry.registerModules([AllCommunityModule]);
// to use myTheme in an application, pass it to the theme grid option
export const myAgGridTheme = themeQuartz.withParams({
    accentColor: '#2298F2',
    backgroundColor: '#CFE0CE',
    borderColor: '#FFFFFF36',
    cellTextColor: '#095C7B',
    fontSize: 12,
    foregroundColor: '#095C7B',
    headerBackgroundColor: '#095C7B',
    headerFontSize: 13,
    headerFontWeight: 500,
    headerTextColor: '#FFFFFF',
    headerVerticalPaddingScale: 1,
    oddRowBackgroundColor: '#CEDCE0',
    spacing: 5,
    wrapperBorder: false,
    wrapperBorderRadius: 0
})
