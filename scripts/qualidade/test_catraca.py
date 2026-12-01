"""Testes da catraca. Rodar: python -m unittest discover -s <pasta deste arquivo>"""
import json
import tempfile
import unittest
from pathlib import Path

import catraca

RAIZ = Path(tempfile.gettempdir()) / "repo-ficticio"


def msg(regra, v):
    return {
        "CA1501": f"'N5' has an object hierarchy '{v}' levels deep within the defining module. Decrease below '5'.",
        "CA1502": f"'F' has a cyclomatic complexity of '{v}'. Rewrite the code to decrease its complexity below '16'.",
        "CA1505": f"'A' has a maintainability index of '{v}'. Increase its maintainability index (MI) above '19'.",
        "CA1506": f"'A' is coupled with '{v}' different types from '2' different namespaces. Below '31'.",
        "S3776": f"Refactor this method to reduce its Cognitive Complexity from {v} to the 15 allowed.",
        "CA9999": "regra que nao e de metrica",
    }[regra]


def achado(regra, valor, arquivo="src/A.cs", linha=1, texto=None, **extra):
    return {
        "ruleId": regra,
        "message": {"text": texto or msg(regra, valor)},
        "locations": [{"physicalLocation": {
            "artifactLocation": {"uri": (RAIZ / arquivo).as_uri()},
            "region": {"startLine": linha, "startColumn": 1}}}],
        **extra,
    }


class Base(unittest.TestCase):
    def setUp(self):
        t = tempfile.TemporaryDirectory()
        self.addCleanup(t.cleanup)
        self.pasta = Path(t.name)
        self.n = 0

    def gravar(self, dados):
        self.n += 1
        p = self.pasta / f"{self.n}.sarif"
        p.write_text(json.dumps(dados), encoding="utf-8-sig")
        return p

    def sarif(self, *achados, versao="2.1.0"):
        return self.gravar({"version": versao, "runs": [{"results": list(achados)}]})

    def coletar(self, *achados):
        return catraca.coletar([self.sarif(*achados)], RAIZ)

    def piora(self, antes, depois, renomes=None):
        return catraca.comparar(self.coletar(*antes), self.coletar(*depois), renomes or {})


class Comparar(Base):
    def test_igual_passa(self):
        self.assertEqual([], self.piora([achado("CA1502", 20)], [achado("CA1502", 20)]))

    def test_linha_deslocada_passa(self):
        self.assertEqual([], self.piora([achado("CA1502", 20, linha=1)], [achado("CA1502", 20, linha=90)]))

    def test_violacao_nova_reprova(self):
        self.assertEqual(1, len(self.piora([], [achado("CA1502", 16)])))

    def test_valor_piorado_reprova(self):
        self.assertEqual(1, len(self.piora([achado("CA1502", 20)], [achado("CA1502", 21)])))

    def test_melhora_passa(self):
        self.assertEqual([], self.piora([achado("CA1502", 20)], [achado("CA1502", 19)]))

    def test_manutenibilidade_menor_e_pior(self):
        self.assertEqual(1, len(self.piora([achado("CA1505", 15)], [achado("CA1505", 14)])))
        self.assertEqual([], self.piora([achado("CA1505", 15)], [achado("CA1505", 16)]))

    def test_cada_regra_de_metrica_e_medida(self):
        for regra in ("CA1501", "CA1502", "CA1506", "S3776"):
            with self.subTest(regra):
                self.assertEqual(1, len(self.piora([achado(regra, 40)], [achado(regra, 41)])))

    def test_segunda_violacao_no_mesmo_arquivo_reprova(self):
        a = achado("CA1502", 30)
        self.assertEqual(1, len(self.piora([a], [a, achado("CA1502", 16, linha=50)])))

    def test_segundo_valor_piorado_reprova(self):
        antes = [achado("CA1502", 30), achado("CA1502", 17, linha=9)]
        depois = [achado("CA1502", 30), achado("CA1502", 25, linha=9)]
        self.assertEqual(1, len(self.piora(antes, depois)))

    def test_outro_arquivo_nao_empresta_folga(self):
        self.assertEqual(1, len(self.piora(
            [achado("CA1502", 30, "src/A.cs")], [achado("CA1502", 20, "src/B.cs")])))

    def test_outra_regra_nao_empresta_folga(self):
        self.assertEqual(1, len(self.piora([achado("CA1502", 30)], [achado("S3776", 20)])))

    def test_renome_leva_o_legado(self):
        self.assertEqual([], self.piora(
            [achado("CA1502", 20, "src/A.cs")], [achado("CA1502", 20, "src/B.cs")],
            {"src/A.cs": "src/B.cs"}))


class Coletar(Base):
    def test_ignora_regra_sem_metrica(self):
        self.assertEqual({}, self.coletar(achado("CA9999", 0)))

    def test_mesmo_achado_em_dois_sarif_conta_uma_vez(self):
        s = self.sarif(achado("CA1502", 20))
        self.assertEqual([20], catraca.coletar([s, s], RAIZ)["CA1502|src/A.cs"])

    def test_ignora_obj_node_modules_e_fora_da_raiz(self):
        fora = achado("CA1502", 20)
        fora["locations"][0]["physicalLocation"]["artifactLocation"]["uri"] = (
            RAIZ.parent / "outro" / "X.cs").as_uri()
        r = self.coletar(fora, achado("CA1502", 20, "src/obj/G.cs"),
                         achado("CA1502", 20, "node_modules/G.cs"), achado("CA1502", 17))
        self.assertEqual({"CA1502|src/A.cs": [17]}, r)

    def test_pastas_dist_e_bin_sao_medidas(self):
        r = self.coletar(achado("CA1502", 20, "src/dist/G.cs"), achado("CA1502", 20, "src/bin/G.cs"))
        self.assertEqual(2, len(r))

    def test_tudo_fora_da_raiz_nao_mede(self):
        with self.assertRaises(catraca.NaoMediu):
            catraca.coletar([self.sarif(achado("CA1502", 20))], RAIZ.parent / "raiz-errada")

    def test_sem_localizacao_nao_mede(self):
        for locais in ([], None):
            with self.subTest(locais=locais), self.assertRaises(catraca.NaoMediu):
                self.coletar(achado("CA1502", 20, locations=locais))

    def test_todos_os_runs_contam(self):
        p = self.gravar({"version": "2.1.0", "runs": [{"results": []}, {"results": [achado("CA1502", 20)]}]})
        self.assertEqual([20], catraca.coletar([p], RAIZ)["CA1502|src/A.cs"])

    def test_supressao_nova_continua_contando(self):
        r = self.coletar(achado("CA1502", 20, suppressions=[{"kind": "inSource"}]))
        self.assertEqual([20], r["CA1502|src/A.cs"])

    def test_sem_arquivo_nao_mede(self):
        with self.assertRaises(catraca.NaoMediu):
            catraca.coletar([], RAIZ)

    def test_sarif_versao_1_nao_mede(self):
        with self.assertRaises(catraca.NaoMediu):
            catraca.coletar([self.sarif(versao="1.0.0")], RAIZ)

    def test_mensagem_em_outro_idioma_nao_mede(self):
        with self.assertRaises(catraca.NaoMediu):
            self.coletar(achado("CA1502", 0, texto="'F' tem uma complexidade ciclomática de '7'."))

    def test_eslint_json(self):
        p = self.gravar([{"filePath": str(RAIZ / "web" / "a.ts"), "messages": [
            {"ruleId": "complexity", "line": 1, "column": 1,
             "message": "Function 'g' has a complexity of 12. Maximum allowed is 10."},
            {"ruleId": "sonarjs/cognitive-complexity", "line": 2, "column": 1,
             "message": "Refactor this function to reduce its Cognitive Complexity from 18 to the 15 allowed."},
            {"ruleId": "max-depth", "line": 3, "column": 1,
             "message": "Blocks are nested too deeply (4). Maximum allowed is 3."},
            {"ruleId": "no-undef", "line": 4, "column": 1, "message": "x"}]}])
        self.assertEqual({"complexity|web/a.ts": [12], "sonarjs/cognitive-complexity|web/a.ts": [18],
                          "max-depth|web/a.ts": [4]}, catraca.coletar([p], RAIZ))

    def test_eslint_erro_de_parse_nao_mede(self):
        p = self.gravar([{"filePath": str(RAIZ / "a.js"), "messages": [
            {"ruleId": None, "fatal": True, "message": "Parsing error", "line": 1, "column": 1}]}])
        with self.assertRaises(catraca.NaoMediu):
            catraca.coletar([p], RAIZ)

    def test_eslint_sem_arquivo_analisado_nao_mede(self):
        with self.assertRaises(catraca.NaoMediu):
            catraca.coletar([self.gravar([])], RAIZ)


class Ordenacao(Base):
    def test_corrigir_uma_e_melhorar_a_pior_passa(self):
        for regra, pior, leve, novo in (("CA1502", 30, 16, 25), ("CA1505", 10, 18, 12)):
            with self.subTest(regra):
                self.assertEqual([], self.piora(
                    [achado(regra, leve, linha=9), achado(regra, pior)], [achado(regra, novo)]))

    def test_eslint_valor_pior_reprova(self):
        for regra in ("complexity", "max-depth"):
            with self.subTest(regra):
                self.assertEqual(1, len(catraca.comparar({f"{regra}|a.js": [12]}, {f"{regra}|a.js": [13]}, {})))


def diff_de(arquivo, linha):
    return f"diff --git a/{arquivo} b/{arquivo}\n--- a/{arquivo}\n+++ b/{arquivo}\n@@ -1 +1 @@\n{linha}\n"


class Regua(unittest.TestCase):
    def test_silenciar_ou_desligar_reprova(self):
        casos = [("P/P.csproj", "+<NoWarn>x</NoWarn>"),
                 ("P/.editorconfig", "+dotnet_diagnostic.S3776.severity = none"),
                 ("P/.editorconfig", "+dotnet_diagnostic.CA1502.severity = none"),
                 ("P/.editorconfig", "+generated_code = true"),
                 ("x.globalconfig", "+dotnet_analyzer_diagnostic.severity = none"),
                 ("a/b.props", "+<RunAnalyzers>false</RunAnalyzers>"),
                 ("a/b.targets", "+<EnableNETAnalyzers>false</EnableNETAnalyzers>"),
                 ("a/b.props", "+<AnalysisLevel>none</AnalysisLevel>"),
                 ("Directory.Build.props", '-<AdditionalFiles Include="CodeMetricsConfig.txt" />'),
                 ("Directory.Build.props", '-<PackageReference Include="SonarAnalyzer.CSharp" />'),
                 ("P/P.csproj", "+<ErrorLog></ErrorLog>"),
                 ("P/C.cs", "+// <auto-generated/>")]
        for arquivo, linha in casos:
            with self.subTest(linha):
                self.assertEqual(1, len(catraca.mexeu_na_regua(diff_de(arquivo, linha))))

    def test_mudanca_comum_passa(self):
        casos = [("P/P.csproj", '+<PackageReference Include="Outro" />'),
                 ("P/P.csproj", " <NoWarn>linha de contexto</NoWarn>"),
                 ("P/C.cs", "+var NoWarn = 1;"),
                 ("docs/a.md", "+NoWarn CA1502")]
        for arquivo, linha in casos:
            with self.subTest(linha):
                self.assertEqual([], catraca.mexeu_na_regua(diff_de(arquivo, linha)))

    def test_cabecalho_do_diff_nao_conta(self):
        self.assertEqual([], catraca.mexeu_na_regua(diff_de("S3776.props", " contexto")))

    def test_arquivo_apagado_e_conferido(self):
        d = ("diff --git a/P/.editorconfig b/P/.editorconfig\n--- a/P/.editorconfig\n"
             "+++ /dev/null\n@@ -1 +0,0 @@\n-generated_code = true\n")
        self.assertEqual(1, len(catraca.mexeu_na_regua(d)))


class ReguaBordas(Base):
    def test_cabecalho_do_segundo_arquivo_nao_conta(self):
        d = diff_de("docs/a.md", "+texto") + ("diff --git a/S3776.props b/S3776.props\n"
                                             "--- a/S3776.props\n+++ b/S3776.props\n")
        self.assertEqual([], catraca.mexeu_na_regua(d))

    def test_auto_generated_fora_de_cs_passa(self):
        self.assertEqual([], catraca.mexeu_na_regua(diff_de("docs/a.md", "+// <auto-generated/>")))

    def test_extensao_no_meio_do_nome_passa(self):
        self.assertEqual([], catraca.mexeu_na_regua(diff_de("docs/x.props.md", "+NoWarn")))

    def test_outras_burlas_reprovam(self):
        for arquivo, linha in [("P/P.csproj.user", "+<NoWarn>x</NoWarn>"),
                               ("Directory.Build.rsp", "+-p:NoWarn=x"),
                               ("x.ruleset", '+<Rule Id="CA1502" Action="None" />'),
                               ("a.props", "+<CodeAnalysisRuleSet>x</CodeAnalysisRuleSet>"),
                               ("P/C.cs", '+[System.CodeDom.Compiler.GeneratedCode("x", "1")]'),
                               ("P/C.g.cs", "+var y = 1;"),
                               ("P/C.g.i.cs", "+var y = 1;"),
                               ("P/C.Designer.cs", "+var y = 1;"),
                               ("P/C.generated.cs", "+var y = 1;"),
                               ("web/package.json", '+    "eslint-plugin-sonarjs": "1.0.0",'),
                               ("package.json", '-    "eslint": "^10.0.0",'),
                               ("package.json", '+    "typescript-eslint": "1.0.0",')]:
            with self.subTest(arquivo=arquivo, linha=linha):
                self.assertEqual(1, len(catraca.mexeu_na_regua(diff_de(arquivo, linha))))

    def test_renome_para_nome_de_gerado_sem_mudar_conteudo_reprova(self):
        d = ("diff --git a/P/C.cs b/P/C.g.cs\nsimilarity index 100%\n"
             "rename from P/C.cs\nrename to P/C.g.cs\n")
        self.assertEqual(1, len(catraca.mexeu_na_regua(d)))

    def test_outra_dependencia_no_package_json_passa(self):
        self.assertEqual([], catraca.mexeu_na_regua(diff_de("package.json", '+    "react": "19.0.0",')))

    def test_nome_gerado_so_no_fim(self):
        self.assertEqual([], catraca.mexeu_na_regua(diff_de("docs/C.g.cs.md", "+texto")))

    def test_versao_do_eslint_so_conta_no_package_json(self):
        self.assertEqual([], catraca.mexeu_na_regua(diff_de("docs/exemplo.json", '+  "eslint": "1.0.0",')))

    def test_arquivo_gerado_conta_uma_vez(self):
        self.assertEqual(1, len(catraca.mexeu_na_regua(diff_de("P/C.g.cs", "+// <auto-generated/>"))))

    def test_cognitiva_js_pior_reprova(self):
        self.assertEqual(1, len(catraca.comparar({"sonarjs/cognitive-complexity|a.js": [18]},
                                                 {"sonarjs/cognitive-complexity|a.js": [19]}, {})))


class LinhaDeComando(Base):
    def rodar(self, antes, depois, *extra):
        b, a = self.sarif(*antes), self.sarif(*depois)
        return catraca.main(["--base", str(b), "--raiz-base", str(RAIZ),
                             "--atual", str(a), "--raiz-atual", str(RAIZ), *extra])

    def test_codigos_de_saida(self):
        self.assertEqual(0, self.rodar([], []))
        self.assertEqual(1, self.rodar([], [achado("CA1502", 20)]))

    def test_menos_arquivos_que_o_minimo_nao_mede(self):
        self.assertEqual(2, self.rodar([], [], "--minimo-atual", "2"))
        self.assertEqual(0, self.rodar([], [], "--minimo-atual", "1"))

    def test_arquivo_de_renomes_do_git(self):
        r = self.pasta / "renomes.txt"
        r.write_text("R100\tsrc/A.cs\tsrc/B.cs\nM\tsrc/C.cs\n", encoding="utf-8")
        self.assertEqual(0, self.rodar([achado("CA1502", 20, "src/A.cs")],
                                       [achado("CA1502", 20, "src/B.cs")], "--renomes", str(r)))

    def test_sem_arquivos_do_pr_nao_mede(self):
        self.assertEqual(2, catraca.main(["--base", str(self.sarif()), "--raiz-base", str(RAIZ),
                                          "--atual", "--raiz-atual", str(RAIZ), "--minimo-atual", "0"]))

    def test_entrada_ruim_nao_mede(self):
        ruim = self.pasta / "ruim.sarif"
        ruim.write_text("{", encoding="utf-8")
        sem_chave = self.sarif(achado("CA1502", 20, locations=[{}]))
        for atual in (ruim, self.pasta / "nao-existe.sarif", sem_chave):
            with self.subTest(atual.name):
                self.assertEqual(2, catraca.main(["--base", str(self.sarif()), "--raiz-base", str(RAIZ),
                                                  "--atual", str(atual), "--raiz-atual", str(RAIZ)]))

    def test_diff_que_mexe_na_regua_reprova(self):
        d = self.pasta / "regua.diff"
        d.write_text(diff_de("P.csproj", "+<NoWarn>CA1502</NoWarn>"), encoding="utf-8")
        self.assertEqual(1, self.rodar([], [], "--diff", str(d)))


if __name__ == "__main__":
    unittest.main()
