import { query } from "../../../../infra/database";

export const dynamic = "force-dynamic";

// Conta só as conexões de clientes a este banco, sem os processos internos.
const CONSULTA_STATUS = `
  SELECT
    current_setting('server_version') AS version,
    current_setting('max_connections')::int AS max_connections,
    (
      SELECT count(*)::int
      FROM pg_stat_activity
      WHERE datname = current_database() AND backend_type = 'client backend'
    ) AS opened_connections
`;

export async function GET() {
  try {
    const { rows } = await query(CONSULTA_STATUS);
    return Response.json({
      updated_at: new Date().toISOString(),
      dependencies: { database: rows[0] },
    });
  } catch (erro) {
    console.error("Falha ao consultar o status do banco:", erro);
    return Response.json(
      { error: "Banco de dados indisponível." },
      { status: 503 },
    );
  }
}
