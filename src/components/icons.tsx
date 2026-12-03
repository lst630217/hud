/**
 * 연락 버튼 아이콘.
 *
 * 전에는 같은 SVG 가 Header·Hero·FloatingCta·EventPopup 네 파일에
 * 여덟 벌 복사돼 있었습니다. 그래서 **전화 아이콘 그림이 상자 안에서
 * 위로 치우쳐 있다는 것을 아무도 못 봤습니다.** 24 짜리 상자에서 그림이
 * y 2~17.4 에만 있어 중심이 9.71 — 2.29 만큼 위였습니다. 둥근 플로팅
 * 버튼에서는 아이콘이 원 가운데가 아니라 위에 붙어 보였고, 글자 옆에
 * 놓였을 때는 번호보다 떠 보였습니다.
 *
 * 그림을 다시 그리는 대신 상자 안에서 옮겨 맞춥니다. 경로의 실제
 * 경계(getBBox)를 재서 중심이 (12, 12) 가 되도록 translate 하는 값이
 * 아래 숫자들입니다. 원본 경로는 그대로 두었으므로 다른 곳에서
 * 가져다 쓰던 모양과 달라지지 않습니다.
 *
 * **새 아이콘을 넣을 때도 여기에 넣으세요.** 컴포넌트 안에 SVG 를
 * 직접 적으면 같은 일이 반복됩니다.
 */

type IconProps = { className?: string };

/**
 * 전화.
 *
 * 실측 경계 x 4.59~20.00 / y 2.00~17.41, 중심 (12.29, 9.71).
 * 가운데로 보내려면 가로 -0.29, 세로 +2.29.
 */
export function PhoneIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <g transform="translate(-0.29 2.29)">
        <path d="M6.6 2h3.2l1.6 4-2 1.4a12 12 0 0 0 5.2 5.2l1.4-2 4 1.6v3.2a2 2 0 0 1-2.2 2A17.8 17.8 0 0 1 4.6 4.2 2 2 0 0 1 6.6 2Z" />
      </g>
    </svg>
  );
}

/**
 * 카카오톡.
 *
 * 실측 중심 (12.00, 11.68). 말풍선 꼬리 때문에 세로로 0.32 위에
 * 있습니다. 눈에 띄는 양은 아니지만 전화와 나란히 놓이므로 맞춰 둡니다.
 */
export function KakaoIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <g transform="translate(0 0.32)">
        <path d="M12 3C6.9 3 2.8 6.2 2.8 10.2c0 2.6 1.7 4.8 4.3 6.1l-1 3.6c-.1.3.2.6.5.4l4.3-2.8c.4 0 .7.1 1.1.1 5.1 0 9.2-3.2 9.2-7.4S17.1 3 12 3Z" />
      </g>
    </svg>
  );
}

/** 문자. 실측 중심 (12.5, 12.5) — 가로·세로 0.5 씩 되돌립니다. */
export function SmsIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <g transform="translate(-0.5 -0.5)">
        <path d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-5 4V5a1 1 0 0 1 1-1Z" />
      </g>
    </svg>
  );
}
