export default async function postUpload(fileData) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/rcms-api/1/upload`,
    {
      method: 'POST',
      body: fileData,
      // multipart 送信は Kuroco の CSRF 保護で X-Requested-With が必須。
      // Content-Type は boundary 付きでブラウザが設定するため指定しない。
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
    },
  );

  const status = await res.json();
  return status;
}
