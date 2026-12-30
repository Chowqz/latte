declare namespace Api {
  interface ExtraRequestConfig {
    showErrorDialog?: boolean
    showNetworkDialog?: boolean
  }

  interface ResponseBase {
    code: number
    msg: string
  }

  interface Response<D = unknown> extends ResponseBase {
    data: D
  }
}
