export async function GET(req: any) {
      // Extract IP address from query parameters
      const { searchParams } = new URL(req.url);
      const ip = searchParams.get('ip');//geting no ip provided
      const token = "caac9e215dd64f438b3ba1d7938c8a20"
      const url = `https://api.findip.net/${ip}?token=${token}`;
      const r = await fetch(url);
      const data = await r.json();
      return new Response(data.country.iso_code, {
            status: 200,
            headers: {
                  "Access-Control-Allow-Origin": "*",
                  "Access-Control-Allow-Methods": "GET, OPTIONS",
                  "Access-Control-Allow-Headers": "Content-Type",
                  "Content-Type": "application/json",
            },
      });
}