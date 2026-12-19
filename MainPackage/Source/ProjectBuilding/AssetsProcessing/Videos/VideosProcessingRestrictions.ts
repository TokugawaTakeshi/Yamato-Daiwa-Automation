namespace VideosProcessingRestrictions {

  export const supportedSourceFilesNamesExtensionsWithoutLeadingDots: ReadonlySet<string> =
      new Set([ "avi", "mov", "mkv", "mp4", "avchd", "flw", "swf" ]);

}


export default VideosProcessingRestrictions;
