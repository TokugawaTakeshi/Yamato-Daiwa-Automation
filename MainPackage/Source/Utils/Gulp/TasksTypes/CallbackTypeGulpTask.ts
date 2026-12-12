export type CallbackTypeGulpTask = (callback: (error?: Error) => void) => void;


export namespace CallbackTypeGulpTask {

  export function createAndFinishImmediately(): CallbackTypeGulpTask {
    return (callback: () => void): void => { callback(); };
  }

}


export default CallbackTypeGulpTask;
