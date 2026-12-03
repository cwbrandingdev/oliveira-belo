export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly details?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }

  static badRequest(message = "Requisição inválida.", details?: unknown) {
    return new ApiError(400, "BAD_REQUEST", message, details);
  }

  static unauthorized(message = "Autenticação necessária.") {
    return new ApiError(401, "UNAUTHORIZED", message);
  }

  static forbidden(message = "Acesso negado.") {
    return new ApiError(403, "FORBIDDEN", message);
  }

  static notFound(message = "Recurso não encontrado.") {
    return new ApiError(404, "NOT_FOUND", message);
  }

  static conflict(message = "Conflito com o estado atual do recurso.") {
    return new ApiError(409, "CONFLICT", message);
  }
}
