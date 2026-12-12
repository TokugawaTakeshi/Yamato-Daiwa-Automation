/* ━━━ < Imports ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
/* ┅┅┅ Restrictions ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
import ECMA_ScriptLogicProcessingRestrictions from "@ECMA_ScriptProcessing/ECMA_ScriptLogicProcessingRestrictions";
import SupportedECMA_ScriptRuntimesTypes = ECMA_ScriptLogicProcessingRestrictions.SupportedECMA_ScriptRuntimesTypes;
import ConsumingProjectBuildingModes from "@ProjectBuilding/Common/Restrictions/ConsumingProjectBuildingModes";
import LintingSettings__FromFile__RawValid from
    "@ProjectBuilding/Common/RawConfig/Reusables/LintingSettings__FromFile__RawValid";

/* ┅┅┅ Raw Valid Settings ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
import SourceCodeProcessingSettingsGenericProperties__FromFile__RawValid from
    "@ProjectBuilding:Common/RawConfig/SourceCodeProcessingSettingsGenericProperties__FromFile__RawValid";
import RevisioningSettings__FromFile__RawValid from
    "@ProjectBuilding/Common/RawConfig/Reusables/RevisioningSettings__FromFile__RawValid";

/* ┅┅┅ Utils ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
import {
  RawObjectDataProcessor,
  getObjectPropertySafely,
  type ArbitraryObject,
  type ReadonlyParsedJSON_Object
} from "@yamato-daiwa/es-extensions";
/* ━━━ Imports > ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */


type ECMA_ScriptLogicProcessingSettings__FromFile__RawValid =

    Readonly<{
      common?: ECMA_ScriptLogicProcessingSettings__FromFile__RawValid.Common;
      linting?: ECMA_ScriptLogicProcessingSettings__FromFile__RawValid.Linting;
      entryPointsGroups:
          Readonly<{ [groupID: string]: ECMA_ScriptLogicProcessingSettings__FromFile__RawValid.EntryPointsGroup; }>;
      localDevelopmentServerOrchestration?:
          ECMA_ScriptLogicProcessingSettings__FromFile__RawValid.LocalDevelopmentServerOrchestration;
      electron?: ECMA_ScriptLogicProcessingSettings__FromFile__RawValid.Electron;
      logging?: ECMA_ScriptLogicProcessingSettings__FromFile__RawValid.Logging;
    }>;


namespace ECMA_ScriptLogicProcessingSettings__FromFile__RawValid {

  /* ━━━ Types ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  /* ┅┅┅ Common ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
  export type Common =
      Readonly<{
        preprocessorVariables?: Common.PreprocessorVariables;
      }>;

  export namespace Common {

    export type PreprocessorVariables =
        Readonly<{
          forAllProjectBuildingModes?: ReadonlyParsedJSON_Object;
          buildingModeDependent?:
              Readonly<{ [projectBuildingMode in ConsumingProjectBuildingModes]?: ReadonlyParsedJSON_Object; }>;
        }>;

  }


  /* ┅┅┅ Linting ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
  export type Linting = LintingSettings__FromFile__RawValid;


  /* ┅┅┅ Entry Points Group ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
  export type EntryPointsGroup =

      SourceCodeProcessingSettingsGenericProperties__FromFile__RawValid.EntryPointsGroup &

      Readonly<{
        targetRuntime: EntryPointsGroup.Runtime;
        associatedMarkupEntryPointsGroupID_ForDynamicModulesLoadingWithoutDevelopmentServer?: string;
        typeScriptConfigurationFileRelativePath?: string;
        preprocessorVariables?: ReadonlyParsedJSON_Object;
        dependenciesViaGlobals?: EntryPointsGroup.DependenciesViaGlobals;
        distributing?: EntryPointsGroup.Distributing;
        buildingModeDependent:
            Readonly<{
              [projectBuildingMode in ConsumingProjectBuildingModes]:
                  EntryPointsGroup.EntryPointsGroupBuildingModeDependentSettings;
            }>;
      }>;

  export namespace EntryPointsGroup {

    /* ╍╍╍ Runtime ╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍ */
    export type Runtime =
        Runtime.Browser |
        Runtime.WebWorker |
        Runtime.NodeJS |
        Runtime.Pug |
        Runtime.Electron.MainProcess |
        Runtime.Electron.RenderingProcess |
        Runtime.Electron.Preload;

    export namespace Runtime {

      export type Browser = Readonly<{ type: SupportedECMA_ScriptRuntimesTypes.browser; }>;

      export type WebWorker = Readonly<{ type: SupportedECMA_ScriptRuntimesTypes.webWorker; }>;

      export type NodeJS =

          Readonly<{
            type: SupportedECMA_ScriptRuntimesTypes.nodeJS;
            minimalVersion:
                Readonly<{
                  major: number;
                  minor?: number;
                }>;
          }>;

      export type Pug = Readonly<{ type: SupportedECMA_ScriptRuntimesTypes.pug; }>;

      /* eslint-disable-next-line @typescript-eslint/no-shadow --
      * Valid TypeScript; no problem will be while invoke `Electron` namespace by correct fully qualified name. */
      export namespace Electron {

        export type MainProcess =

            Readonly<{
              type: SupportedECMA_ScriptRuntimesTypes.electronMainProcess;
              minimalVersion:
                  Readonly<{
                    major: number;
                    minor?: number;
                  }>;
            }>;

        export type RenderingProcess =
            Readonly<{
              type: SupportedECMA_ScriptRuntimesTypes.electronRendererProcess;
              minimalVersion:
                  Readonly<{
                    major: number;
                    minor?: number;
                  }>;
            }>;

        export type Preload =
            Readonly<{
              type: SupportedECMA_ScriptRuntimesTypes.electronPreload;
              minimalVersion:
                  Readonly<{
                    major: number;
                    minor?: number;
                  }>;
            }>;

      }

    }


    /* ╍╍╍ Dependencies via Globals ╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍ */
    export type DependenciesViaGlobals =
        Readonly<{ [key: DependenciesViaGlobals.PackageID]: DependenciesViaGlobals.GlobalConstantName; }>;

    export namespace DependenciesViaGlobals {
      export type PackageID = string;
      export type GlobalConstantName = string;
    }


    /* ╍╍╍ Distributing ╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍ */
    export type Distributing =
        Readonly<{
          exposingOfExportsFromEntryPoints?: Distributing.ExposingOfExportsFromEntryPoints;
          externalizingDependencies?: ReadonlyArray<Distributing.ExternalizingDependencies.PackageName>;
          typeScriptTypesDeclarations?: Distributing.TypeScriptTypesDeclarations;
        }>;

    export namespace Distributing {

      export type ExposingOfExportsFromEntryPoints =
          Readonly<{
            mustExpose: boolean;
            namespace?: string;
            mustAssignToWindowObject?: boolean;
          }>;

      export namespace ExternalizingDependencies {
        export type PackageName = string;
      }

      export type TypeScriptTypesDeclarations =
          Readonly<{
            mustGenerate?: boolean;
            fileNameWithoutExtension?: string;
          }>;

    }


    /* ╍╍╍ Building Mode Dependent ╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍ */
    export type EntryPointsGroupBuildingModeDependentSettings =
        SourceCodeProcessingSettingsGenericProperties__FromFile__RawValid.EntryPointsGroup.BuildingModeDependent &
        Readonly<{
          revisioning?: RevisioningSettings__FromFile__RawValid;
          dynamicallyLoadedFilesSubdirectory?: string;
          dynamicallyLoadedFilesNamesTemplate?: string;
          preprocessorVariables?: ReadonlyParsedJSON_Object;
        }>;

  }


  /* ┅┅┅ Local Development Server Orchestration ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
  export type LocalDevelopmentServerOrchestration =

      Readonly<{
        targetSingularEntryPointsGroupID: string;
        arguments?: ReadonlyArray<string>;
        environmentVariables?: Readonly<{ [variableName: string]: string; }>;
        environmentVariablesFileRelativePath?: string;
      }>;


  /* ┅┅┅ Electron ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
  export type Electron =

      Readonly<{
        hotReloadingForLocalDevelopmentMode: Electron.HotReloadingForLocalDevelopmentMode;
      }>;

  export namespace Electron {

    export type HotReloadingForLocalDevelopmentMode = {
      rootDirectoryRelativePath: string;
      ignoredFilesAndDirectoriesRelativePaths?: ReadonlyArray<string>;
    };

  }


  /* ┅┅┅ Logging ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
  export type Logging =

      Readonly<{

        filesPaths?: boolean;
        filesCount?: boolean;
        partialFilesAndParentEntryPointsCorrespondence?: boolean;
        filesWatcherEvents?: boolean;

        linting:

            Readonly<{
              starting?: boolean;
              completionWithoutIssues?: boolean;
            }>;

      }>;


  /* ━━━ Properties Specification ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  export const propertiesSpecification: RawObjectDataProcessor.PropertiesSpecification = {

    /* ┅┅┅ Common ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
    $common: {

      newName: "common",
      type: Object,
      isUndefinedForbidden: false,
      mustTransformNullToUndefined: true,

      properties: {

        $forAllProjectBuildingModes: {

          newName: "forAllProjectBuildingModes",
          type: Object,
          isUndefinedForbidden: false,
          mustTransformNullToUndefined: true,

          /* [ Theory ]
           * This schema is unknown in advance, thus cannot be validated. While manipulating with the initial object
           *   strategy is enabled for the RawObjectDataProcessor, all properties will be kept without validation.
           * */
          properties: {}

        },

        $buildingModeDependent: {

          newName: "buildingModeDependent",
          type: RawObjectDataProcessor.ValuesTypesIDs.associativeArray,
          isUndefinedForbidden: false,
          mustTransformNullToUndefined: true,
          areUndefinedTypeValuesForbidden: true,
          areNullTypeValuesForbidden: true,
          minimalEntriesCount: 1,

          allowedKeys: [
            "$staticPreview",
            "$localDevelopment",
            "$testing",
            "$staging",
            "$production"
          ],

          keysRenamings: {
            $staticPreview: ConsumingProjectBuildingModes.staticPreview,
            $localDevelopment: ConsumingProjectBuildingModes.localDevelopment,
            $testing: ConsumingProjectBuildingModes.testing,
            $staging: ConsumingProjectBuildingModes.staging,
            $production: ConsumingProjectBuildingModes.production
          },

          value: {

            type: Object,

            /* [ Theory ]
             * This schema is unknown in advance, thus cannot be validated. While manipulating with the initial object
             *   strategy is enabled for the RawObjectDataProcessor, all properties will be kept without validation.
             * */
            properties: {}

          }

        }

      }

    },


    /* ┅┅┅ Linting ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
    $linting: {
      newName: "linting",
      type: Object,
      isUndefinedForbidden: false,
      mustTransformNullToUndefined: true,
      properties: LintingSettings__FromFile__RawValid.propertiesSpecification
    },

    /* ┅┅┅ Entry Points Group ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
    ...SourceCodeProcessingSettingsGenericProperties__FromFile__RawValid.generatePropertiesSpecification({

      entryPointsGroupBuildingModeIndependentSpecificSettingsLocalizedPropertiesSpecification: {

        /* ╍╍╍ Target Runtime ╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍ */
        $targetRuntime: {

          newName: "targetRuntime",
          type: Object,
          isUndefinedForbidden: true,
          isNullForbidden: true,

          properties: {

            $type: {
              newName: "type",
              type: String,
              isUndefinedForbidden: true,
              isNullForbidden: true,
              allowedAlternatives: Object.values(SupportedECMA_ScriptRuntimesTypes)
            },

            $minimalVersion: {

              newName: "minimalVersion",
              type: Object,
              undefinedForbiddenIf: {
                predicate: (runtimeConfig: ArbitraryObject): boolean =>
                    [
                      SupportedECMA_ScriptRuntimesTypes.nodeJS,
                      SupportedECMA_ScriptRuntimesTypes.electronMainProcess,
                      SupportedECMA_ScriptRuntimesTypes.electronRendererProcess,
                      SupportedECMA_ScriptRuntimesTypes.electronPreload
                      /* eslint-disable-next-line @typescript-eslint/consistent-type-assertions --
                      * Even `runtimeConfig.type` is `undefined` or `null` it still can be safely compared with elements
                      *   of enumeration. */
                    ].includes(runtimeConfig.type as SupportedECMA_ScriptRuntimesTypes.electronPreload),
                descriptionForLogging: "Target runtime is NodeJS or Electron-like"
              },
              isNullForbidden: true,

              properties: {

                $major: {
                  newName: "major",
                  type: Number,
                  isUndefinedForbidden: true,
                  isNullForbidden: true,
                  numbersSet: RawObjectDataProcessor.NumbersSets.naturalNumber,
                  isNaN_Forbidden: true
                },

                $minor: {
                  newName: "minor",
                  type: Number,
                  isUndefinedForbidden: false,
                  isNullForbidden: true,
                  numbersSet: RawObjectDataProcessor.NumbersSets.naturalNumberOrZero,
                  isNaN_Forbidden: true
                }

              }

            }

          }

        },


        /* ╍╍╍ Associated Markup Entry Points Group ID for Dynamic Modules Loading without Development Server ╍╍╍╍╍╍╍ */
        $associatedMarkupEntryPointsGroupID_ForDynamicModulesLoadingWithoutDevelopmentServer: {
          newName: "associatedMarkupEntryPointsGroupID_ForDynamicModulesLoadingWithoutDevelopmentServer",
          type: String,
          isUndefinedForbidden: false,
          isNullForbidden: true,
          minimalCharactersCount: 1
        },

        /* ╍╍╍ TypeScript Configuration File Relative Path ╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍ */
        $typeScriptConfigurationFileRelativePath: {
          newName: "typeScriptConfigurationFileRelativePath",
          type: String,
          isUndefinedForbidden: false,
          isNullForbidden: true,
          minimalCharactersCount: 1
        },


        /* ╍╍╍ Preprocessor Variables ╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍ */
        $preprocessorVariables: {

          newName: "preprocessorVariables",
          type: Object,
          isUndefinedForbidden: false,
          mustTransformNullToUndefined: true,

          /* [ Theory ]
           * This schema is unknown in advance, thus cannot be validated. While manipulating with the initial object
           *   strategy is enabled for the RawObjectDataProcessor, all properties will be kept without validation.
           * */
          properties: {}

        },

        /* ╍╍╍ Dependencies via Globals ╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍ */
        $dependenciesViaGlobals: {

          newName: "dependenciesViaGlobals",
          type: RawObjectDataProcessor.ValuesTypesIDs.associativeArray,
          isUndefinedForbidden: false,
          mustTransformNullToUndefined: true,
          areUndefinedTypeValuesForbidden: true,
          areNullTypeValuesForbidden: true,
          minimalEntriesCount: 1,

          value: {
            type: String,
            minimalCharactersCount: 1
          }

        },

        /* ╍╍╍ Distributing ╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍╍ */
        $distributing: {

          newName: "distributing",
          type: Object,
          isUndefinedForbidden: false,
          isNullForbidden: true,

          properties: {

            $exposingOfExportsFromEntryPoints: {

              newName: "exposingOfExportsFromEntryPoints",
              type: Object,
              isUndefinedForbidden: false,
              isNullForbidden: true,
              properties: {

                $mustExpose: {
                  newName: "mustExpose",
                  type: Boolean,
                  isUndefinedForbidden: true,
                  isNullForbidden: true
                },

                $namespace: {
                  newName: "namespace",
                  type: String,
                  isUndefinedForbidden: false,
                  mustBeUndefinedIf: {
                    predicate:
                      (
                        {
                          rawData__currentObjectDepth,
                          targetPropertyPathSegments,
                          rawData__full
                        }:
                            RawObjectDataProcessor.ConditionAssociatedWithProperty.Predicate.Parameter
                      ): boolean =>
                          rawData__currentObjectDepth.$mustAssignToWindowObject !== true &&
                              getObjectPropertySafely(
                                rawData__full,
                                /* eslint-disable-next-line @typescript-eslint/no-magic-numbers --
                                * The name with enough reasonable length (<= 120 characters) has not been decided.
                                * `-3` expresses the relational depth of the `$targetRuntime.$type` property. */
                                [ ...targetPropertyPathSegments.slice(0, -3), "$targetRuntime", "$type" ]
                              ) ===
                                  SupportedECMA_ScriptRuntimesTypes.browser,

                    /* [ Theory ]
                     * If has been set, the Webpack will fail with "Library name must be unset. Common configuration
                     *   options that specific library names are 'output.library[.name]', 'entry.xyz.library[.name]',
                     *   'ModuleFederationPlugin.name' and 'ModuleFederationPlugin.library[.name]'.` error for the browser
                     *   runtime case. */
                    descriptionForLogging: "`targetRuntime` is browser"
                  },
                  isNullForbidden: true
                },

                $mustAssignToWindowObject: {
                  newName: "mustAssignToWindowObject",
                  type: Boolean,
                  isUndefinedForbidden: false,
                  isNullForbidden: true
                }

              }

            },

            $externalizingDependencies: {
              newName: "externalizingDependencies",
              isUndefinedForbidden: false,
              mustTransformNullToUndefined: true,
              areUndefinedElementsForbidden: true,
              areNullElementsForbidden: true,
              type: Array,
              element: {
                type: String,
                minimalCharactersCount: 1
              }
            },

            $typeScriptTypesDeclarations: {

              newName: "typeScriptTypesDeclarations",
              type: Object,
              isUndefinedForbidden: false,
              mustTransformNullToUndefined: true,

              properties: {

                $mustGenerate: {
                  newName: "mustGenerate",
                  type: Boolean,
                  isUndefinedForbidden: false,
                  isNullForbidden: true
                },

                $fileNameWithoutExtension: {
                  newName: "fileNameWithoutExtension",
                  type: String,
                  isUndefinedForbidden: false,
                  isNullForbidden: true
                }

              }

            }

          }

        }

      },

      /* ┅┅┅ Building Mode Dependent ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
      entryPointsGroupBuildingModeDependentSpecificSettingsLocalizedPropertiesSpecification: {

        $revisioning: {
          newName: "revisioning",
          type: Object,
          isUndefinedForbidden: false,
          mustTransformNullToUndefined: true,
          properties: RevisioningSettings__FromFile__RawValid.propertiesSpecification
        },

        $dynamicallyLoadedFilesSubdirectory: {
          newName: "dynamicallyLoadedFilesSubdirectory",
          type: String,
          isUndefinedForbidden: false,
          isNullForbidden: true,
          minimalCharactersCount: 1
        },

        $dynamicallyLoadedFilesNamesTemplate: {
          newName: "dynamicallyLoadedFilesNamesTemplate",
          type: String,
          isUndefinedForbidden: false,
          isNullForbidden: true,
          minimalCharactersCount: 1
        },

        $preprocessorVariables: {

          newName: "preprocessorVariables",
          type: Object,
          isUndefinedForbidden: false,
          mustTransformNullToUndefined: true,

          /* [ Theory ]
           * This schema is unknown in advance, thus cannot be validated. While manipulating with the initial object
           *   strategy is enabled for the RawObjectDataProcessor, all properties will be kept without validation.
           * */
          properties: {}

        }

      }

    }),

    /* ┅┅┅ Local Development Server Orchestration ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
    $localDevelopmentServerOrchestration: {

      newName: "localDevelopmentServerOrchestration",
      type: Object,
      isUndefinedForbidden: false,
      mustTransformNullToUndefined: true,

      properties: {

        $targetSingularEntryPointsGroupID: {
          newName: "targetSingularEntryPointsGroupID",
          type: String,
          isUndefinedForbidden: true,
          isNullForbidden: true,
          minimalCharactersCount: 1
        },

        $arguments: {
          newName: "arguments",
          type: Array,
          isUndefinedForbidden: false,
          isNullForbidden: true,
          areUndefinedElementsForbidden: true,
          areNullElementsForbidden: true,
          element: {
            type: String,
            minimalCharactersCount: 1
          }
        },

        $environmentVariables: {
          newName: "environmentVariables",
          type: RawObjectDataProcessor.ValuesTypesIDs.associativeArray,
          isUndefinedForbidden: false,
          isNullForbidden: true,
          areUndefinedTypeValuesForbidden: true,
          areNullTypeValuesForbidden: true,
          value: {
            type: String,
            minimalCharactersCount: 1
          }
        },

        $environmentVariablesFileRelativePath: {
          newName: "environmentVariablesFileRelativePath",
          type: String,
          isUndefinedForbidden: false,
          isNullForbidden: true,
          minimalCharactersCount: 1
        }

      }

    },

    /* ┅┅┅ Electron ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
    $electron: {

      newName: "electron",
      type: Object,
      isUndefinedForbidden: false,
      mustTransformNullToUndefined: true,

      properties: {

        $hotReloadingForLocalDevelopmentMode: {

          newName: "hotReloadingForLocalDevelopmentMode",
          type: Object,
          isUndefinedForbidden: true,
          mustTransformNullToUndefined: true,

          properties: {

            $rootDirectoryRelativePath: {
              newName: "rootDirectoryRelativePath",
              type: String,
              isUndefinedForbidden: true,
              isNullForbidden: true,
              minimalCharactersCount: 1
            },

            $ignoredFilesAndDirectoriesRelativePaths: {
              newName: "ignoredFilesAndDirectoriesRelativePaths",
              type: Array,
              isUndefinedForbidden: false,
              mustTransformNullToUndefined: true,
              areUndefinedElementsForbidden: true,
              areNullElementsForbidden: true,
              element: {
                type: String,
                minimalCharactersCount: 1
              }
            }

          }

        }

      }

    },

    /* ┅┅┅ Logging ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
    $logging: {

      newName: "logging",
      type: Object,
      isUndefinedForbidden: false,
      mustTransformNullToUndefined: true,

      properties: {

        $filesPaths: {
          newName: "filesPaths",
          type: Boolean,
          isUndefinedForbidden: false,
          isNullForbidden: true
        },

        $filesCount: {
          newName: "filesCount",
          type: Boolean,
          isUndefinedForbidden: false,
          isNullForbidden: true
        },

        $partialFilesAndParentEntryPointsCorrespondence: {
          newName: "partialFilesAndParentEntryPointsCorrespondence",
          type: Boolean,
          isUndefinedForbidden: false,
          isNullForbidden: true
        },


        $filesWatcherEvents: {
          newName: "filesWatcherEvents",
          type: Boolean,
          isUndefinedForbidden: false,
          isNullForbidden: true
        },

        $linting: {

          newName: "linting",
          type: Object,
          isUndefinedForbidden: false,
          isNullForbidden: true,

          properties: {

            $starting: {
              newName: "starting",
              type: Boolean,
              isUndefinedForbidden: false,
              isNullForbidden: true
            },

            $completionWithoutIssues: {
              newName: "completionWithoutIssues",
              type: Boolean,
              isUndefinedForbidden: false,
              isNullForbidden: true
            }

          }

        }

      }

    }

  };

}


export default ECMA_ScriptLogicProcessingSettings__FromFile__RawValid;
