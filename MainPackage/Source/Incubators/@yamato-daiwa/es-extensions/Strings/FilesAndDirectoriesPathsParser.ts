import {
  Logger,
  InvalidParameterValueError,
  splitString,
  replaceDoubleBackslashesWithForwardSlashes,
  isNotUndefined
} from "@yamato-daiwa/es-extensions";


export abstract class FilesAndDirectoriesPathsParser {

  public static parse(
    sourceDataAndOptions:
        Readonly<{
          targetPath: string;
          mustReturnAbsentingPartsAsEmptyStrings: true;
        }>
  ): FilesAndDirectoriesPathsParser.ParsedPath.EmptyStringsForAbsentingParts;

  public static parse(
    sourceDataAndOptions:
        Readonly<{
          targetPath: string;
          mustReturnAbsentingPartsAsEmptyStrings: false;
        }>
  ): FilesAndDirectoriesPathsParser.ParsedPath.UndefinedForAbsentingParts;

  public static parse(
    {
      targetPath,
      mustReturnAbsentingPartsAsEmptyStrings
    }:
        Readonly<{
          targetPath: string;
          mustReturnAbsentingPartsAsEmptyStrings: boolean;
        }>
  ): FilesAndDirectoriesPathsParser.ParsedPath {

    const fragmentIsolationResult: Array<string> = splitString(targetPath, "#");
    let pathWithoutFragment: string;
    let fragment: string | undefined;

    /* [ Theory ] Actual for paths without fragments. */
    if (fragmentIsolationResult.length === 1) {

      pathWithoutFragment = fragmentIsolationResult[0];

    } else if (fragmentIsolationResult.length === 2) {

      if (fragmentIsolationResult[0].length === 0) {

        fragment = fragmentIsolationResult[1];

        /* [ Theory ] Actual if path is lone hash ("#") */
        if (fragment.length === 0) {

          Logger.throwErrorWithFormattedMessage({
            errorInstance:
                new InvalidParameterValueError({
                  parameterNumber: 1,
                  parameterName: "targetPath",
                  messageSpecificPart: "The hash (\"#\") passed via \"targetPath\" does not represent the valid path."
                }),
            title: InvalidParameterValueError.localization.defaultTitle,
            occurrenceLocation: "FilesAndDirectoriesPathsParser.parse(sourceDataAndOptions)"
          });

        }


        return mustReturnAbsentingPartsAsEmptyStrings ?
            {
              root: "",
              directory: "",
              rootAndDirectory: "",
              fileNameWithExtensions: "",
              base: "",
              fileNameWithoutExtensions: "",
              stem: "",
              fileNameExtensions: [],
              lastFileNameExtension: "",
              fragment
            } :
            {
              fragment,
              fileNameExtensions: []
            };

      } else if (fragmentIsolationResult[1].length === 0) {

        pathWithoutFragment = fragmentIsolationResult[0];

      } else {

        pathWithoutFragment = fragmentIsolationResult[0];
        fragment = fragmentIsolationResult[1];

      }

    } else {

      Logger.throwErrorWithFormattedMessage({
        errorInstance:
            new InvalidParameterValueError({
              parameterNumber: 1,
              parameterName: "targetPath",
              messageSpecificPart:
                  `The passed value ${ targetPath } of "targetPath" does not represent the valid file or directory path` +
                    "because includes multiple hashes."
            }),
        title: InvalidParameterValueError.localization.defaultTitle,
        occurrenceLocation: "FilesAndDirectoriesPathsParser.parse(sourceDataAndOptions)"
      });

    }


    const pathWithoutFragment__forwardSlashesSeparatorsOnly: string =
        replaceDoubleBackslashesWithForwardSlashes(pathWithoutFragment);

    const pathSegments: Array<string> =
        [
          ...pathWithoutFragment__forwardSlashesSeparatorsOnly.startsWith("/") ? [ "/" ] : [],
          ...splitString(pathWithoutFragment__forwardSlashesSeparatorsOnly, "/").
              filter((pathSegment: string): boolean => pathSegment.length > 0)
        ];

    const firstSegment: string = pathSegments[0];

    let root: string | undefined;

    if (firstSegment === "") {
      root = "/";
    } else if ((/^[A-W]:$/u).test(firstSegment)) {
      root = firstSegment;
    }

    if (pathSegments.length === 1) {
      return mustReturnAbsentingPartsAsEmptyStrings ?
          {
            root: root ?? "",
            directory: "",
            fileNameWithExtensions: "",
            base: "",
            fileNameWithoutExtensions: "",
            stem: "",
            fileNameExtensions: [],
            lastFileNameExtension: "",
            fragment: fragment ?? ""
          } :
          {
            ...isNotUndefined(root) ? { root } : null,
            ...isNotUndefined(fragment) ? { fragment } : null,
            fileNameExtensions: []
          };
    }


    const lastPathSegment: string = pathSegments[pathSegments.length - 1];
    let fileNameWithExtensions: string | undefined;
    let fileNameWithoutExtensions: string | undefined;
    const fileNameExtensions: Array<string> = [];
    let lastFileNameExtension: string | undefined;

    if (lastPathSegment === ".") {

      Logger.throwErrorWithFormattedMessage({
      errorInstance:
          new InvalidParameterValueError({
            parameterNumber: 1,
            parameterName: "sourceDataAndOptions",
            messageSpecificPart:
              `Specified value "${ lastPathSegment }" of the property "targetPath" does not represent valid file name ` +
                "of file path."
          }),
      title: InvalidParameterValueError.localization.defaultTitle,
      occurrenceLocation: "FilesAndDirectoriesPathsParser.parse(sourceDataAndOptions)"
    });

    } else if (lastPathSegment.includes(".")) {

      fileNameWithExtensions = lastPathSegment;
      const dotSeparatedSubsegments: Array<string> = splitString(fileNameWithExtensions, ".");
      fileNameWithoutExtensions = dotSeparatedSubsegments[0];
      fileNameExtensions.push(...dotSeparatedSubsegments.slice(1));
      lastFileNameExtension = fileNameExtensions[fileNameExtensions.length - 1];

    }


    let directory: string | undefined;

    if (pathSegments.length > 2) {

      directory =
        pathSegments.
            slice(
              isNotUndefined(root) ? 1 : 0,
              isNotUndefined(fileNameWithExtensions) ? -1 : pathSegments.length
            ).
            join("/");

    }

    let rootAndDirectory: string | undefined;

    if (root === "/") {
      rootAndDirectory = isNotUndefined(directory) ? `/${ directory }` : "/";
    } else if (isNotUndefined(root)) {
      rootAndDirectory = isNotUndefined(directory) ? [ root, directory ].join("/") : `${ root }/`;
    }


    return mustReturnAbsentingPartsAsEmptyStrings ?
        {

          root: root ?? "",
          directory: directory ?? "",
          rootAndDirectory: rootAndDirectory ?? "",

          fileNameWithExtensions: fileNameWithExtensions ?? "",
          base: fileNameWithExtensions ?? "",

          fileNameWithoutExtensions: fileNameWithoutExtensions ?? "",
          stem: fileNameWithoutExtensions ?? "",

          fileNameExtensions,
          lastFileNameExtension: lastFileNameExtension ?? "",

          fragment: fragment ?? ""

        } :
        {

          ...isNotUndefined(root) ? { root } : null,
          ...isNotUndefined(directory) ? { directory } : null,
          ...isNotUndefined(rootAndDirectory) ? { rootAndDirectory } : null,

          ...isNotUndefined(fileNameWithExtensions) ?
              {
                fileNameWithExtensions,
                base: fileNameWithExtensions
              } :
              null,

          ...isNotUndefined(fileNameWithoutExtensions) ?
              {
                fileNameWithoutExtensions,
                base: fileNameWithoutExtensions
              } :
              null,

          fileNameExtensions,

          ...isNotUndefined(lastFileNameExtension) ? { lastFileNameExtension } : null,

          ...isNotUndefined(fragment) ? { fragment } : null

        };

  }

}


export namespace FilesAndDirectoriesPathsParser {

  export type ParsedPath =
      ParsedPath.EmptyStringsForAbsentingParts |
      ParsedPath.UndefinedForAbsentingParts;


  export namespace ParsedPath {

    export type EmptyStringsForAbsentingParts =

        Readonly<{

          root: string;
          directory: string;
          rootAndDirectory: string;

          fileNameWithExtensions: string;
          base: string;

          fileNameWithoutExtensions: string;
          stem: string;

          fileNameExtensions: Array<string>;
          lastFileNameExtension: string;

          fragment: string;

        }>;

    export type UndefinedForAbsentingParts =

        Readonly<{

          root?: string;
          directory?: string;
          rootAndDirectory?: string;

          fileNameWithExtensions?: string;
          base?: string;

          fileNameWithoutExtensions?: string;
          stem?: string;

          fileNameExtensions: Array<string>;
          lastFileNameExtension?: string;

          fragment?: string;

        }>;

  }

}
