# korean-id-masking — 신분증 이미지 판독·마스킹 (Korean ID document reading and masking)

[![npm](https://img.shields.io/npm/v/korean-id-masking.svg)](https://www.npmjs.com/package/korean-id-masking) [![license](https://img.shields.io/npm/l/korean-id-masking.svg)](LICENSE)

**신분증 이미지를 판독하고 주민번호를 가리는 Node.js 라이브러리.** Read Korean ID document images and mask the resident number.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

## 30초 시작

```bash
npm install korean-id-masking
```

```js
const { maskIdCard } = require('korean-id-masking');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await maskIdCard({ image: 'sample-image' });
console.log(result.data);
```

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-id-masking)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await maskIdCard({ image: 'sample-image' }, { test: true });
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `maskIdCard()` | 주민등록증 판독·마스킹 | 30P |
| `maskDriverLicense()` | 운전면허증 판독·마스킹 | 30P |
| `maskResidenceCard()` | 외국인등록증 판독·마스킹 | 30P |
| `maskPassport()` | 여권 판독·마스킹 | 30P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `maskIdCard(input, options?)` — 주민등록증 판독·마스킹

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image` | file | 필수 | 주민등록증 앞면 이미지 하나입니다. PNG 또는 JPEG만 받으며 50MB 이하입니다. PDF·HEIC는 PNG·JPEG로 바꿔 보내세요. |

응답 예시:

```json
{
  "data": {
    "result": {
      "document_type": "id_card",
      "fields": {
        "name": "홍길동",
        "rrn_front": "900101",
        "rrn_back_first": "1",
        "issue_date": "20200115"
      },
      "masked_image": "iVBORw0KGgoAAAANSUhEUgAA...(생략)",
      "image_mime": "image/png",
      "elapsed_ms": 332
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 470,
    "pl_id": 1595643
  }
}
```

### `maskDriverLicense(input, options?)` — 운전면허증 판독·마스킹

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image` | file | 필수 | 주민등록번호(또는 외국인등록번호)가 인쇄된 운전면허증 앞면 이미지 하나입니다. PNG 또는 JPEG만 받으며 50MB 이하입니다. |

응답 예시:

```json
{
  "data": {
    "result": {
      "document_type": "driver_license",
      "fields": {
        "name": "홍길동",
        "rrn_front": "900101",
        "rrn_back_first": "1",
        "license_number": "11-22-333333-44",
        "issue_date": "20210520",
        "serial_number": "A1B2C3"
      },
      "masked_image": "iVBORw0KGgoAAAANSUhEUgAA...(생략)",
      "image_mime": "image/png",
      "elapsed_ms": 346
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 490,
    "pl_id": 1595644
  }
}
```

### `maskResidenceCard(input, options?)` — 외국인등록증 판독·마스킹

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image` | file | 필수 | 외국인등록증·영주증·외국국적동포 국내거소신고증 중 한 장의 앞면 이미지입니다. PNG 또는 JPEG만 받으며 50MB 이하입니다. |

응답 예시:

```json
{
  "data": {
    "result": {
      "document_type": "residence_card",
      "fields": {
        "registration_number_front": "900101",
        "registration_number_back_first": "5",
        "name": "JOHN SMITH",
        "country_region": "UNITED STATES",
        "residence_status": "거주(F-2)"
      },
      "masked_image": "iVBORw0KGgoAAAANSUhEUgAA...(생략)",
      "image_mime": "image/png",
      "elapsed_ms": 644
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 780,
    "pl_id": 1595641
  }
}
```

### `maskPassport(input, options?)` — 여권 판독·마스킹

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image` | file | 필수 | 여권 인적사항면 이미지 하나입니다. 맨 아래 두 줄 코드(MRZ)가 잘리지 않게 촬영해야 합니다. PNG 또는 JPEG만 받으며 50MB 이하입니다. |

응답 예시:

```json
{
  "data": {
    "result": {
      "document_type": "passport",
      "fields": {
        "country_code": "KOR",
        "surname": "HONG",
        "given_names": "GILDONG",
        "korean_name": "홍길동",
        "date_of_birth": "19900101",
        "sex": "M",
        "nationality": "REPUBLIC OF KOREA"
      },
      "masked_image": "iVBORw0KGgoAAAANSUhEUgAA...(생략)",
      "image_mime": "image/png",
      "elapsed_ms": 458
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 610,
    "pl_id": 1595642
  }
}
```

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 자주 묻는 질문

**이미지는 어떻게 보내나요?**

image 에 Buffer 또는 { path: "파일경로" } 를 넘기면 multipart 로 전송합니다.

**마스킹된 이미지는 어떻게 받나요?**

응답의 result.masked_image 가 base64 문자열입니다. Buffer.from(값, "base64") 로 파일에 저장하세요.

**조회가 실패하면 요금이 나가나요?**

오류 응답은 요금이 차감되지 않습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-id-ocr | [npm](https://www.npmjs.com/package/korean-id-ocr) | [GitHub](https://github.com/lead788/korean-id-ocr) |
| korean-id-verify | [npm](https://www.npmjs.com/package/korean-id-verify) | [GitHub](https://github.com/lead788/korean-id-verify) |

## 링크

- [개발가이드](https://apick.app/dev_guide/identity_document_id_card?utm_source=github&utm_medium=lib&utm_campaign=korean-id-masking)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-id-masking)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
