export async function POST() {
  const plan = 'startup';
  const price = 99;
  const discount = 0.2;

  const checkoutUrl = `/checkout?plan=${plan}&price=${price}&discount=${discount}`;

  return Response.json({
    ok: true,
    plan,
    price,
    discount,
    checkoutUrl,
  });
}