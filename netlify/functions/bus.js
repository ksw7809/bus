exports.handler = async (event) => {
  const { cityCode, nodeId } = event.queryStringParameters;
  const apiKey = process.env.TAGO_API_KEY;

  if (!cityCode || !nodeId || !apiKey) {
    return { statusCode: 400, body: JSON.stringify({ error: "필수 파라미터 누락" }) };
  }

  const url = `http://apis.data.go.kr/1613000/ArvlInfoInqireService/getSttnAcctoArvlPrearngeInfoList`
    + `?serviceKey=${encodeURIComponent(apiKey)}`
    + `&cityCode=${cityCode}`
    + `&nodeId=${nodeId}`
    + `&_type=json&numOfRows=20&pageNo=1`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(data),
    };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: "BIS 서버 통신 오류" }) };
  }
};
