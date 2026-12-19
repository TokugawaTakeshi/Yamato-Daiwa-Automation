/* ─── Restrictions ───────────────────────────────────────────────────────────────────────────────────────────────── */
import PROCESSABLE_FILES_POINTER_ALIAS_PREFIX from
    "@ProjectBuilding/Common/Restrictions/ResourcesReferences/PROCESSABLE_FILES_POINTER_ALIAS_PREFIX";

/* ─── Utils ──────────────────────────────────────────────────────────────────────────────────────────────────────── */
import {
  appendFragmentToURI,
  appendLastFileNameExtension,
  explodeURI_PathToSegments,
  getLastExtensionOfFileNameByPath,
  filterMap,
  getURI_Fragment,
  getURI_PartWithoutFragment,
  isNull,
  isUndefined,
  Logger,
  type WarningLog
} from "@yamato-daiwa/es-extensions";
import { ImprovedPath } from "@yamato-daiwa/es-extensions-nodejs";

/* ─── Localization ───────────────────────────────────────────────────────────────────────────────────────────────── */
import resourcesPointersResolverLocalization__english from "./ResourcesPointersResolverLocalization.english";


abstract class ResourcesPointersResolver {

  public static localization: ResourcesPointersResolver.Localization = resourcesPointersResolverLocalization__english;

  protected static resolveOutputResourceFileAbsolutePathIfPossible(
    {
      pickedPathOfTargetResourceFile,
      sourceFilesTopDirectoriesAliasesAndRespectiveAbsolutePathsMap,
      supportedEntryPointsSourceFileNameExtensionsWithoutLeadingDots,
      sourceAndOutputFilesAbsolutePathsCorrespondenceMap,
      logging: {
        parentFileAbsolutePath,
        fileTypeForLogging__singularForm,
        fileTypeForLogging__pluralForm
      }
    }: Readonly<{
      pickedPathOfTargetResourceFile: string;
      sourceFilesTopDirectoriesAliasesAndRespectiveAbsolutePathsMap: ReadonlyMap<string, string>;
      supportedEntryPointsSourceFileNameExtensionsWithoutLeadingDots: ReadonlySet<string>;
      sourceAndOutputFilesAbsolutePathsCorrespondenceMap: ReadonlyMap<string, string>;
      logging: Readonly<{
        parentFileAbsolutePath: string;
        fileTypeForLogging__singularForm: string;
        fileTypeForLogging__pluralForm: string;
      }>;
    }>
  ): string | null {

    const segmentsOfPickedPath: ReadonlyArray<string> = explodeURI_PathToSegments(pickedPathOfTargetResourceFile);
    const firstSegmentOfPickedPath: string | undefined = segmentsOfPickedPath[0];

    if (isUndefined(firstSegmentOfPickedPath)) {
      return null;
    }


    if (firstSegmentOfPickedPath.startsWith(PROCESSABLE_FILES_POINTER_ALIAS_PREFIX)) {

      const sourceFilesTopDirectoryAbsolutePathOfCurrentAlias: string | undefined =
          sourceFilesTopDirectoriesAliasesAndRespectiveAbsolutePathsMap.get(firstSegmentOfPickedPath);

      if (isUndefined(sourceFilesTopDirectoryAbsolutePathOfCurrentAlias)) {

        Logger.logWarning(
          ResourcesPointersResolver.localization.generateUnknownResourcesGroupAliasWarningLog({
            resourcesGroupAlias: firstSegmentOfPickedPath,
            resourceFileType__singularForm: fileTypeForLogging__singularForm,
            resourcePointer: pickedPathOfTargetResourceFile,
            resourceFileType__pluralForm: fileTypeForLogging__pluralForm,
            parentFileAbsolutePath,
            formattedResourcesGroupsAliasesAndCorrespondingAbsolutePathsMap: Array.
                from(sourceFilesTopDirectoriesAliasesAndRespectiveAbsolutePathsMap.entries()).
                map(
                  (
                    [ sourceFilesTopDirectoriesAlias, sourceFilesTopDirectoryAbsolutePath ]: Readonly<[ string, string ]>
                  ): string =>
                      ` ● ${ sourceFilesTopDirectoriesAlias }: ${ sourceFilesTopDirectoryAbsolutePath }`
                ).
                join("\n")
          })
        );

        return null;

      }


      const sourceFileComputedAbsolutePathPossiblyWithoutFileNameExtension: string = ImprovedPath.joinSegments(
        [ sourceFilesTopDirectoryAbsolutePathOfCurrentAlias, ...segmentsOfPickedPath.slice(1) ],
        { alwaysForwardSlashSeparators: true }
      );

      const explicitlySpecifiedLastFileNameExtensionWithoutDotOfSourceFile: string | null =
          getLastExtensionOfFileNameByPath({
            targetPath: sourceFileComputedAbsolutePathPossiblyWithoutFileNameExtension,
            withLeadingDot: false
          });

      if (
        isNull(explicitlySpecifiedLastFileNameExtensionWithoutDotOfSourceFile) ||
            !supportedEntryPointsSourceFileNameExtensionsWithoutLeadingDots.
                has(explicitlySpecifiedLastFileNameExtensionWithoutDotOfSourceFile)
      ) {

        const possibleAbsolutePathsOfTargetSourceFileWithoutFragment: Array<string> =
            Array.from(supportedEntryPointsSourceFileNameExtensionsWithoutLeadingDots).map(
              (supportedStylesheetFileNameExtensionWithoutLeadingDot: string): string =>
                  getURI_PartWithoutFragment(
                    appendLastFileNameExtension({
                      targetPath: sourceFileComputedAbsolutePathPossiblyWithoutFileNameExtension,
                      targetFileNameExtensionWithOrWithoutLeadingDot: supportedStylesheetFileNameExtensionWithoutLeadingDot,
                      mustAppendDuplicateEvenIfTargetLastFileNameExtensionAlreadyPresentsAtSpecifiedPath: false
                    })
                  )
            );

        const searchingResultsInSourceFilesAbsolutePathsAndOutputFilesActualPathsMap: Map<string, string> = filterMap({
          targetMap: sourceAndOutputFilesAbsolutePathsCorrespondenceMap,
          filter:
              (sourceFileAbsolutePath: string): boolean =>
                  possibleAbsolutePathsOfTargetSourceFileWithoutFragment.includes(sourceFileAbsolutePath),
          mutably: false
        });

        if (searchingResultsInSourceFilesAbsolutePathsAndOutputFilesActualPathsMap.size === 0) {

          Logger.logWarning(
            ResourcesPointersResolver.localization.
                generateNoMatchesForResourceReferenceWihtoutExplicitSupportedFileNameExtensionWarningLog({
                  resourcePointer: pickedPathOfTargetResourceFile,
                  formattedListOfCheckedAbsolutePathsOfTargetFiles:
                    possibleAbsolutePathsOfTargetSourceFileWithoutFragment.map(
                        (possibleAbsolutePathOfTargetSourceFileWithoutFragment: string): string =>
                            ` ● ${ possibleAbsolutePathOfTargetSourceFileWithoutFragment }`
                    ).join("\n"),
                  resourceFileType__singularForm: fileTypeForLogging__singularForm
                })
          );

          return null;

        }


        return appendFragmentToURI({
          targetURI: Array.from(searchingResultsInSourceFilesAbsolutePathsAndOutputFilesActualPathsMap.values())[0],
          targetFragmentWithOrWithoutLeadingHash: getURI_Fragment({
            targetURI: sourceFileComputedAbsolutePathPossiblyWithoutFileNameExtension,
            withLeadingHash: false
          }),
          mustReplaceFragmentIfThereIsOneAlready: false
        });

      }

      const resolvedFileOutputAbsolutePath: string | undefined = sourceAndOutputFilesAbsolutePathsCorrespondenceMap.
          get(sourceFileComputedAbsolutePathPossiblyWithoutFileNameExtension);

      if (isUndefined(resolvedFileOutputAbsolutePath)) {

        Logger.logWarning(
          ResourcesPointersResolver.localization.generateFileNotFoundForResolvedResourceReferenceWarningLog({
            resourcePointer: pickedPathOfTargetResourceFile,
            resourceFileType__singularForm: fileTypeForLogging__singularForm,
            resolvedFileAbsolutePath: sourceFileComputedAbsolutePathPossiblyWithoutFileNameExtension
          })
        );

        return null;

      }


      return resolvedFileOutputAbsolutePath;

    }


    return null;

  }

}


namespace ResourcesPointersResolver {

  export type Localization = Readonly<{

    generateUnknownResourcesGroupAliasWarningLog: (
      templateVariables: Localization.UnknownResourcesGroupPointerWarningLog.TemplateVariables
    ) => Localization.UnknownResourcesGroupReferenceWarningLog;

    generateNoMatchesForResourceReferenceWihtoutExplicitSupportedFileNameExtensionWarningLog: (
      templateVariables: Localization.NoMatchesForAliasedFilePathWithoutFileNameExtensionWarningLog.TemplateVariables
    ) => Localization.NoMatchesForAliasedFilePathWithoutFilenameExtensionWarningLog;

    generateFileNotFoundForResolvedResourceReferenceWarningLog: (
      templateVariables: Localization.NoOutputFileExistingForSpecifiedSourceFilePathWarningLog.TemplateVariables
    ) => Localization.NoOutputFileExistingForSpecifiedSourceFilePathWarningLog;

  }>;

  export namespace Localization {

    export type UnknownResourcesGroupReferenceWarningLog = Readonly<Pick<WarningLog, "title" | "description">>;

    export namespace UnknownResourcesGroupPointerWarningLog {
      export type TemplateVariables = Readonly<{
        resourcePointer: string;
        resourcesGroupAlias: string;
        resourceFileType__singularForm: string;
        resourceFileType__pluralForm: string;
        parentFileAbsolutePath: string;
        formattedResourcesGroupsAliasesAndCorrespondingAbsolutePathsMap: string;
      }>;
    }


    export type NoMatchesForAliasedFilePathWithoutFilenameExtensionWarningLog =
        Readonly<Pick<WarningLog, "title" | "description">>;

    export namespace NoMatchesForAliasedFilePathWithoutFileNameExtensionWarningLog {
      export type TemplateVariables = Readonly<{
        resourcePointer: string;
        resourceFileType__singularForm: string;
        formattedListOfCheckedAbsolutePathsOfTargetFiles: string;
      }>;
    }


    export type NoOutputFileExistingForSpecifiedSourceFilePathWarningLog =
        Readonly<Pick<WarningLog, "title" | "description">>;

    export namespace NoOutputFileExistingForSpecifiedSourceFilePathWarningLog {
      export type TemplateVariables = Readonly<{
        resourcePointer: string;
        resourceFileType__singularForm: string;
        resolvedFileAbsolutePath: string;
      }>;
    }

  }

}


export default ResourcesPointersResolver;
