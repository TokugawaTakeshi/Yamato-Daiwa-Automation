export type PromiseTypeGulpTask = () => Promise<void>;


export namespace PromiseTypeGulpTask {

  export function createAndFinishImmediately(): PromiseTypeGulpTask {
    return async (): Promise<void> => Promise.resolve();
  }

}


export default PromiseTypeGulpTask;
