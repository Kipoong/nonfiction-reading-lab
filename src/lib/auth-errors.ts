const MESSAGES: Record<string, string> = {
  invalid_credentials: "이메일이나 비밀번호가 맞지 않습니다.",
  email_not_confirmed: "아직 이메일을 확인하지 않았습니다. 메일함에서 확인 링크를 눌러 주세요.",
  email_address_invalid: "이메일 주소를 확인해 주세요.",
  user_already_exists: "이미 가입한 이메일입니다. 로그인해 주세요.",
  weak_password: "더 복잡한 비밀번호를 정해 주세요.",
  same_password: "지금 쓰는 비밀번호와 다르게 정해 주세요.",
  signup_disabled: "지금은 새로 가입할 수 없습니다.",
  over_email_send_rate_limit: "메일을 너무 자주 요청했습니다. 잠시 뒤 다시 시도해 주세요.",
  over_request_rate_limit: "요청이 너무 많습니다. 잠시 뒤 다시 시도해 주세요.",
};

export function describeAuthError(error: { code?: string }): string {
  return MESSAGES[error.code ?? ""] ?? "요청을 처리하지 못했습니다. 잠시 뒤 다시 시도해 주세요.";
}
