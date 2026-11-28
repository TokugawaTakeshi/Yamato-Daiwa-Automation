import type VinylFile from "vinyl";


/** @description Used for the plain `VinylFile` (not `VinylFileClass`)  */
export default function extractStringifiedContentFromVinylFile(targetFile: VinylFile): string {

  if (targetFile.contents === null) {
    return "";
  }


  if (!(targetFile.contents instanceof Buffer)) {
    return "";
  }


  return targetFile.contents.toString();

}
