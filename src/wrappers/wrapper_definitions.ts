export type MavixWrapper =
  | 'mavixProvider'
  | 'mavixMultiProvider'
  | 'mavixBuilder'
  | 'mavixSelector'
  | 'mavixListener'
  | 'mavixMultiListener'
  | 'mavixRepositoryProvider'
  | 'mavixMultiRepositoryProvider';

export interface WrapperDefinition {
  title: string;
  command: string;
  wrapper: MavixWrapper;
}

export const wrapperDefinitions:
  readonly WrapperDefinition[] = [
    {
      title: 'Wrap with MavixProvider',
      command: 'mavix.wrapWithProvider',
      wrapper: 'mavixProvider',
    },
    {
      title: 'Wrap with MavixMultiProvider',
      command: 'mavix.wrapWithMultiProvider',
      wrapper: 'mavixMultiProvider',
    },
    {
      title: 'Wrap with MavixBuilder',
      command: 'mavix.wrapWithBuilder',
      wrapper: 'mavixBuilder',
    },
    {
      title: 'Wrap with MavixSelector',
      command: 'mavix.wrapWithSelector',
      wrapper: 'mavixSelector',
    },
    {
      title: 'Wrap with MavixListener',
      command: 'mavix.wrapWithListener',
      wrapper: 'mavixListener',
    },
    {
      title: 'Wrap with MavixMultiListener',
      command: 'mavix.wrapWithMultiListener',
      wrapper: 'mavixMultiListener',
    },
    {
      title: 'Wrap with MavixRepositoryProvider',
      command: 'mavix.wrapWithRepositoryProvider',
      wrapper: 'mavixRepositoryProvider',
    },
    {
      title: 'Wrap with MavixMultiRepositoryProvider',
      command: 'mavix.wrapWithMultiRepositoryProvider',
      wrapper: 'mavixMultiRepositoryProvider',
    },
  ];