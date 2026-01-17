export class ApiError extends Error {
  constructor(
    public status: number,
    message?: string
  ) {
    super(message || ApiError.getDefaultMessage(status));
    this.name = "ApiError";
  }

  static getDefaultMessage(status: number): string {
    switch (status) {
      case 400:
        return "잘못된 요청입니다.";
      case 401:
        return "인증에 실패했습니다.";
      case 403:
        return "접근 권한이 없습니다.";
      case 404:
        return "요청한 리소스를 찾을 수 없습니다.";
      case 429:
        return "요청이 너무 많습니다. 잠시 후 다시 시도해주세요.";
      case 500:
      case 502:
      case 503:
        return "서버에 문제가 발생했습니다. 잠시 후 다시 시도해주세요.";
      default:
        return "알 수 없는 오류가 발생했습니다.";
    }
  }

  get isServerError(): boolean {
    return this.status >= 500;
  }

  get isClientError(): boolean {
    return this.status >= 400 && this.status < 500;
  }
}

export class NetworkError extends Error {
  constructor() {
    super("네트워크 연결을 확인해주세요.");
    this.name = "NetworkError";
  }
}
