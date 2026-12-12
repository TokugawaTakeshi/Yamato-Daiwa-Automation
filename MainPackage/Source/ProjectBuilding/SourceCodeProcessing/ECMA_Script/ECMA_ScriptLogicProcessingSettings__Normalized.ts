/* ━━━ < Imports ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
/* ┅┅┅ Restrictions ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
import type ECMA_ScriptLogicProcessingRestrictions from "@ECMA_ScriptProcessing/ECMA_ScriptLogicProcessingRestrictions";

/* ┅┅┅ Normalized Configuration ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
import type SourceCodeProcessingGenericProperties__Normalized from
    "@ProjectBuilding/Common/NormalizedConfig/SourceCodeProcessingGenericProperties__Normalized";
import type LintingSettings__Normalized from "@ProjectBuilding/Common/NormalizedConfig/LintingSettings__Normalized";
import type RevisioningSettings__Normalized from
    "@ProjectBuilding/Common/NormalizedConfig/Reusables/RevisioningSettings__Normalized";

/* ┅┅┅ Utils ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
import type TypeScript from "typescript";
import type { ArbitraryObject } from "@yamato-daiwa/es-extensions";
/* ━━━ Imports > ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */


type ECMA_ScriptLogicProcessingSettings__Normalized =

    Readonly<{
      common: ECMA_ScriptLogicProcessingSettings__Normalized.Common;
      linting: ECMA_ScriptLogicProcessingSettings__Normalized.Linting;
      relevantEntryPointsGroups:
          ReadonlyMap<
            SourceCodeProcessingGenericProperties__Normalized.EntryPointsGroup.ID,
            ECMA_ScriptLogicProcessingSettings__Normalized.EntryPointsGroup
          >;
      localDevelopmentServerOrchestration?: ECMA_ScriptLogicProcessingSettings__Normalized.LocalDevelopmentServerOrchestration;
      electron?: ECMA_ScriptLogicProcessingSettings__Normalized.Electron;
      logging: ECMA_ScriptLogicProcessingSettings__Normalized.Logging;
    }>;


namespace ECMA_ScriptLogicProcessingSettings__Normalized {

  /* ━━━ Common ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  export type Common = SourceCodeProcessingGenericProperties__Normalized.Common;


  /* ━━━ Linting ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  export type Linting = LintingSettings__Normalized;


  /* ━━━ EntryPointsGroup ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  export type EntryPointsGroup =

      SourceCodeProcessingGenericProperties__Normalized.EntryPointsGroup &

      Readonly<{
        targetRuntime: EntryPointsGroup.Runtime;
        associatedMarkupEntryPointsGroupID_ForDynamicModulesLoadingWithoutDevelopmentServer?: string;
        typeScriptConfigurationFileAbsolutePath: string;
        typeScriptCompilerOptions: Readonly<TypeScript.CompilerOptions>;
        directoriesAliasesAndCorrespondingAbsolutePathsMap: ReadonlyMap<string, ReadonlyArray<string>>;
        revisioning: RevisioningSettings__Normalized;
        distributing?: EntryPointsGroup.Distributing;
        preprocessorVariables: ArbitraryObject;
        dependenciesViaGlobals: EntryPointsGroup.DependenciesViaGlobals;
      }>;

  export namespace EntryPointsGroup {

    /* ┅┅┅ Runtime ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
    export type Runtime =
        Runtime.Browser |
        Runtime.WebWorker |
        Runtime.NodeJS |
        Runtime.Pug |
        Runtime.Electron.MainProcess |
        Runtime.Electron.RenderingProcess |
        Runtime.Electron.Preload;

    export namespace Runtime {

      export type Browser =
          Readonly<{ type: ECMA_ScriptLogicProcessingRestrictions.SupportedECMA_ScriptRuntimesTypes.browser; }>;

      export type WebWorker =
          Readonly<{ type: ECMA_ScriptLogicProcessingRestrictions.SupportedECMA_ScriptRuntimesTypes.webWorker; }>;

      export type NodeJS =
          Readonly<{
            type: ECMA_ScriptLogicProcessingRestrictions.SupportedECMA_ScriptRuntimesTypes.nodeJS;
            minimalVersion:
                Readonly<{
                  major: number;
                  minor?: number;
                }>;
          }>;

      export type Pug = Readonly<{ type: ECMA_ScriptLogicProcessingRestrictions.SupportedECMA_ScriptRuntimesTypes.pug; }>;

      /* eslint-disable-next-line @typescript-eslint/no-shadow --
      * Valid TypeScript; no problem will be while invoke `Electron` namespace by correct fully qualified name. */
      export namespace Electron {

        export type MainProcess =
            Readonly<{
              type: ECMA_ScriptLogicProcessingRestrictions.SupportedECMA_ScriptRuntimesTypes.electronMainProcess;
              minimalVersion:
                  Readonly<{
                    major: number;
                    minor?: number;
                  }>;
            }>;

        export type RenderingProcess =
            Readonly<{
              type: ECMA_ScriptLogicProcessingRestrictions.SupportedECMA_ScriptRuntimesTypes.electronRendererProcess;
              minimalVersion:
                  Readonly<{
                    major: number;
                    minor?: number;
                  }>;
            }>;

        export type Preload =
            Readonly<{
              type: ECMA_ScriptLogicProcessingRestrictions.SupportedECMA_ScriptRuntimesTypes.electronPreload;
              minimalVersion:
                  Readonly<{
                    major: number;
                    minor?: number;
                  }>;
            }>;

      }

    }


    /* ┅┅┅ Distributing ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
    export type Distributing =

        Readonly<{
          exposingOfExportsFromEntryPoints: Distributing.ExposingOfExportsFromEntryPoints;
          externalizingDependencies: ReadonlyArray<Distributing.ExternalizingDependencies.PackageName>;
          typeScriptTypesDeclarations: Distributing.TypeScriptTypesDeclarations;
        }>;

    export namespace Distributing {

      export type ExposingOfExportsFromEntryPoints =

          Readonly<{
            mustExpose: boolean;
            namespace?: string;
            mustAssignToWindowObject: boolean;
          }>;

      export namespace ExternalizingDependencies {
        export type PackageName = string;
      }

      export type TypeScriptTypesDeclarations =

          Readonly<{
            mustGenerate: boolean;
            fileNameWithoutExtension: string;
          }>;

    }

    export type DependenciesViaGlobals =
        Readonly<{ [key: DependenciesViaGlobals.PackageID]: DependenciesViaGlobals.GlobalConstantName; }>;

    export namespace DependenciesViaGlobals {
      export type PackageID = string;
      export type GlobalConstantName = string;
    }

  }


  /* ━━━ Local Development Server Orchestration ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  export type LocalDevelopmentServerOrchestration =

      Readonly<{
        targetSourceFileAbsolutePath: string;
        arguments: ReadonlyArray<string>;
        environmentVariables: Readonly<{ [variableName: string]: string; }>;
      }>;


  /* ━━━ Electron ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  export type Electron =

      Readonly<{ hotReloadingForLocalDevelopmentMode: Electron.HotReloadingForLocalDevelopmentMode; }>;

  export namespace Electron {

    export type HotReloadingForLocalDevelopmentMode = {
      rootDirectoryAbsolutePath: string;
      ignoredFilesAndDirectoriesAbsolutePaths: ReadonlyArray<string>;
    };

  }


  /* ━━━ Logging ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  export type Logging =

      Readonly<{

        filesPaths: boolean;
        filesCount: boolean;
        partialFilesAndParentEntryPointsCorrespondence: boolean;
        filesWatcherEvents: boolean;

        linting:

            Readonly<{
              starting: boolean;
              completionWithoutIssues: boolean;
            }>;

      }>;

}


export default ECMA_ScriptLogicProcessingSettings__Normalized;
