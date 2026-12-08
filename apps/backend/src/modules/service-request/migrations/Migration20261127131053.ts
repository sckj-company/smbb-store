import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261127131053 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "service_request" ("id" text not null, "tipo" text check ("tipo" in ('recarga', 'preventiva_corretiva')) not null, "quilos" real not null, "tipo_extintor" text not null default 'Pó Químico', "estado_extintor" text null, "componentes" text null, "nome_cliente" text not null, "telefone" text not null, "estado" text check ("estado" in ('recebido', 'em_analise', 'confirmado', 'em_andamento', 'concluido', 'cancelado')) not null default 'recebido', "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "service_request_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_service_request_deleted_at" ON "service_request" ("deleted_at") WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "service_request" cascade;`);
  }

}
