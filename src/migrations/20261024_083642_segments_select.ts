import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/* Editada à mão: o drizzle gerou um cast do texto longo de "segments" para o
   enum novo, o que falharia e perderia o conteúdo. Aqui o texto é renomeado
   para "segments_description" e "segments" nasce de novo como enum vazio.
   Os CREATE TYPE toleram tipo já existente porque um push do dev server
   chegou a criar os dois enums (sem uso) no banco de produção. */

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "cases" RENAME COLUMN "segments" TO "segments_description";
  ALTER TABLE "_cases_v" RENAME COLUMN "version_segments" TO "version_segments_description";
  DO $$ BEGIN
    CREATE TYPE "public"."enum_cases_segments" AS ENUM('Hotelaria', 'Turismo', 'Saúde', 'Educação', 'Varejo', 'Alimentos e bebidas', 'Construção civil', 'Indústria', 'Logística', 'Finanças');
  EXCEPTION WHEN duplicate_object THEN null;
  END $$;
  DO $$ BEGIN
    CREATE TYPE "public"."enum__cases_v_version_segments" AS ENUM('Hotelaria', 'Turismo', 'Saúde', 'Educação', 'Varejo', 'Alimentos e bebidas', 'Construção civil', 'Indústria', 'Logística', 'Finanças');
  EXCEPTION WHEN duplicate_object THEN null;
  END $$;
  ALTER TABLE "cases" ADD COLUMN "segments" "public"."enum_cases_segments";
  ALTER TABLE "_cases_v" ADD COLUMN "version_segments" "public"."enum__cases_v_version_segments";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "cases" DROP COLUMN "segments";
  ALTER TABLE "_cases_v" DROP COLUMN "version_segments";
  DROP TYPE "public"."enum_cases_segments";
  DROP TYPE "public"."enum__cases_v_version_segments";
  ALTER TABLE "cases" RENAME COLUMN "segments_description" TO "segments";
  ALTER TABLE "_cases_v" RENAME COLUMN "version_segments_description" TO "version_segments";`)
}
