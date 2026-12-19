namespace AudiosProcessingRestrictions {

  export const supportedSourceFilesNamesExtensionsWithoutLeadingDots: ReadonlySet<string> =
      new Set([ "mp3", "ogg", "wma", "wav", "flac" ]);

}


export default AudiosProcessingRestrictions;
