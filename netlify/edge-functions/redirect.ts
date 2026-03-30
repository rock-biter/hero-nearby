export default async (request: Request, context: any) => {
  const url = new URL(request.url);
  if (
    url.hostname === "quartiere.dev" ||
    url.hostname === "www.quartiere.dev"
  ) {
    return new Response(null, {
      status: 301,
      headers: {
        Location: `https://informaticidiquartiere.org${url.pathname}`,
      },
    });
  }
  return context.next();
};

export const config = { path: "/*" };
