/* ━━━ < Imports ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
/* ┅┅┅ Normalized Settings ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
import type ECMA_ScriptLogicProcessingSettings__Normalized from
    "@ECMA_ScriptProcessing/ECMA_ScriptLogicProcessingSettings__Normalized";

/* ┅┅┅ Settings Representatives ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
import type ECMA_ScriptLogicProcessingSettingsRepresentative from
    "@ECMA_ScriptProcessing/ECMA_ScriptLogicProcessingSettingsRepresentative";

/* ┅┅┅ Utils ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
import {
  Logger,
  AlgorithmMismatchError,
  extractFileNameWithAllExtensionsFromPath,
  removeLastFileNameExtensionFromPath
} from "@yamato-daiwa/es-extensions";
import { ImprovedGlob, ImprovedPath } from "@yamato-daiwa/es-extensions-nodejs";
/* ━━━ Imports > ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */


export default class ECMA_ScriptLogicEntryPointsSourceFilesAbsolutePathsAndOutputFilesActualPathsMapGenerator {

  public static generate(
    ecmaScriptLogicProcessingConfigRepresentative: ECMA_ScriptLogicProcessingSettingsRepresentative
  ): Map<string, string> {

    const entryPointsSourceFilesAbsolutePathsAndOutputFilesActualPathsMap: Map<string, string> = new Map<string, string>();

    for (
      const entryPointsGroupNormalizedSettings
      of ecmaScriptLogicProcessingConfigRepresentative.relevantEntryPointsGroupsSettings.values()
    ) {

      const sourceFilesAbsolutePaths: Array<string> = ImprovedGlob.getFilesAbsolutePathsSynchronously(
        entryPointsGroupNormalizedSettings.sourceFilesGlobSelectors
      );

      for (const sourceFileAbsolutePath of sourceFilesAbsolutePaths) {
        entryPointsSourceFilesAbsolutePathsAndOutputFilesActualPathsMap.set(
          ImprovedPath.replacePathSeparatorsToForwardSlashes(sourceFileAbsolutePath),
          ECMA_ScriptLogicEntryPointsSourceFilesAbsolutePathsAndOutputFilesActualPathsMapGenerator.
              getEntryPointsOutputFileActualAbsolutePath(sourceFileAbsolutePath, entryPointsGroupNormalizedSettings)
        );
      }

    }

    return entryPointsSourceFilesAbsolutePathsAndOutputFilesActualPathsMap;

  }


  private static getEntryPointsOutputFileActualAbsolutePath(
    sourceFileAbsolutePath: string,
    entryPointsGroupNormalizedSettings: ECMA_ScriptLogicProcessingSettings__Normalized.EntryPointsGroup
  ): string {

    let correspondingOutputFileAbsolutePath: string;

    if (entryPointsGroupNormalizedSettings.revisioning.mustExecute) {

      const targetOutputFileGlobSelector: string = ImprovedPath.joinSegments(
        [
            entryPointsGroupNormalizedSettings.outputFilesTopDirectoryAbsolutePath,
            ImprovedPath.computeRelative({
              forWhichPath: ImprovedPath.extractDirectoryFromFilePath({
                targetPath: sourceFileAbsolutePath,
                ambiguitiesResolution: {
                  mustConsiderLastSegmentStartingWithDotAsDirectory: false,
                  mustConsiderLastSegmentWithNonLeadingDotAsDirectory: false,
                  mustConsiderLastSegmentWithoutDotsAsFileNameWithoutExtension: true
                },
                alwaysForwardSlashSeparators: true
              }),
              relativeToWhichPath: entryPointsGroupNormalizedSettings.sourceFilesTopDirectoryAbsolutePath
            }),
          `${ 
            ImprovedPath.extractFileNameWithoutExtensionFromPath({
              targetPath: sourceFileAbsolutePath,
              mustThrowErrorIfLastPathSegmentHasNoDots: true
            }) 
          }**.js`
        ],
        { alwaysForwardSlashSeparators: true }
      );

      const targetOutputFileSearchResults: Array<string> = ImprovedGlob.getFilesAbsolutePathsSynchronously(
        [ targetOutputFileGlobSelector ]
      );

      if (targetOutputFileSearchResults.length === 0) {
        Logger.throwErrorWithFormattedMessage({
          errorInstance:
              new AlgorithmMismatchError(
                `The output file corresponding to entry point source file "${ sourceFileAbsolutePath }" has not been found`
              ),
          occurrenceLocation:
              "ECMA_ScriptLogicEntryPointsSourceFilesAbsolutePathsAndOutputFilesActualPathsMapGenerator" +
                  ".getEntryPointsOutputFileActualAbsolutePath(...parameters)",
          title: AlgorithmMismatchError.localization.defaultTitle
        });
      } else if (targetOutputFileSearchResults.length > 1) {
        Logger.throwErrorWithFormattedMessage({
          errorInstance: new AlgorithmMismatchError(
              `The following entry point source files corresponding to source file "${ sourceFileAbsolutePath }"` +
                "has been found:\n" +
              `${ 
                targetOutputFileSearchResults.map(
                  (targetOutputFileSearchResult: string): string => 
                      `● ${ targetOutputFileSearchResult }`
                ).
                    join("\n") 
              }\n` +
              "If previous build has not been deleted please delete it manually."
          ),
          occurrenceLocation:
              "ECMA_ScriptLogicEntryPointsSourceFilesAbsolutePathsAndOutputFilesActualPathsMapGenerator." +
                  "getEntryPointsOutputFileActualAbsolutePath(...parameters)",
          title: AlgorithmMismatchError.localization.defaultTitle
        });
      }

      correspondingOutputFileAbsolutePath = targetOutputFileSearchResults[0];

    } else {

      correspondingOutputFileAbsolutePath = ImprovedPath.joinSegments(
        [
          entryPointsGroupNormalizedSettings.outputFilesTopDirectoryAbsolutePath,
          ImprovedPath.computeRelative({
            forWhichPath: ImprovedPath.extractDirectoryFromFilePath({
              targetPath: sourceFileAbsolutePath,
              ambiguitiesResolution: {
                mustConsiderLastSegmentStartingWithDotAsDirectory: false,
                mustConsiderLastSegmentWithNonLeadingDotAsDirectory: false,
                mustConsiderLastSegmentWithoutDotsAsFileNameWithoutExtension: true
              },
              alwaysForwardSlashSeparators: true
            }),
            relativeToWhichPath: entryPointsGroupNormalizedSettings.sourceFilesTopDirectoryAbsolutePath
          }),
          `${ 
            extractFileNameWithAllExtensionsFromPath({ 
              targetPath: removeLastFileNameExtensionFromPath(sourceFileAbsolutePath),
              mustThrowErrorIfLastPathSegmentHasNoDots: false
            }) 
          }.js`
        ],
        { alwaysForwardSlashSeparators: true }
      );
    }


    return correspondingOutputFileAbsolutePath;

  }

}
