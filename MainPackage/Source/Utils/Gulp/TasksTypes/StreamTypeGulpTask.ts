import { PassThrough } from "stream";


type StreamTypeGulpTask = () => NodeJS.ReadWriteStream;


namespace StreamTypeGulpTask {

  export function createAndFinishImmediately(): StreamTypeGulpTask {
    return (): NodeJS.ReadWriteStream => new PassThrough().end();
  }

}


export default StreamTypeGulpTask;
