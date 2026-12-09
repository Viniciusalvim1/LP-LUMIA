#!/usr/bin/env python3
"""Gera as planilhas de /modelos em public/modelos (só biblioteca padrão).
Uso: python3 scripts/gerar-planilhas.py
"""
import zipfile
from pathlib import Path
from xml.sax.saxutils import escape

DESTINO = Path(__file__).resolve().parent.parent / "public" / "modelos"
LINHAS = 200  # linhas já com fórmula

# estilos: 0 normal, 1 cabeçalho, 2 moeda, 3 percentual
STYLES = """<?xml version="1.0" encoding="UTF-8"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
<numFmts count="1"><numFmt numFmtId="164" formatCode="&quot;R$&quot; #,##0.00"/></numFmts>
<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts>
<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF183A51"/></patternFill></fill></fills>
<borders count="1"><border/></borders>
<cellStyleXfs count="1"><xf/></cellStyleXfs>
<cellXfs count="4"><xf/><xf fontId="1" fillId="2" applyFont="1" applyFill="1"/><xf numFmtId="164" applyNumberFormat="1"/><xf numFmtId="10" applyNumberFormat="1"/></cellXfs>
</styleSheet>"""

def col(i):
    return chr(ord("A") + i)

def celula(ref, v, estilo=0):
    s = f' s="{estilo}"' if estilo else ""
    if v is None:
        return f'<c r="{ref}"{s}/>' if estilo else ""
    if isinstance(v, str) and v.startswith("="):
        return f'<c r="{ref}"{s}><f>{escape(v[1:])}</f></c>'
    if isinstance(v, (int, float)):
        return f'<c r="{ref}"{s}><v>{v}</v></c>'
    return f'<c r="{ref}"{s} t="inlineStr"><is><t>{escape(v)}</t></is></c>'

def gerar(nome, cabecalho, estilos, exemplos, formulas, topo=()):
    """topo: linhas (rótulo, valor, estilo) acima da tabela."""
    linhas, n = [], 1
    for rotulo, valor, est in topo:
        linhas.append(f'<row r="{n}">{celula(f"A{n}", rotulo)}{celula(f"B{n}", valor, est)}</row>')
        n += 1
    if topo:
        n += 1
    cab = n
    linhas.append(f'<row r="{n}">' + "".join(celula(f"{col(i)}{n}", h, 1) for i, h in enumerate(cabecalho)) + "</row>")
    primeira = cab + 1
    for k in range(LINHAS):
        r = primeira + k
        ex = exemplos[k] if k < len(exemplos) else [None] * len(cabecalho)
        cs = []
        for i in range(len(cabecalho)):
            v = formulas[i].format(r=r, p=r - 1, i=primeira) if i in formulas else ex[i]
            cs.append(celula(f"{col(i)}{r}", v, estilos[i]))
        linhas.append(f'<row r="{r}">{"".join(cs)}</row>')
    cols = "".join(f'<col min="{i+1}" max="{i+1}" width="{max(18, len(h)+4)}" customWidth="1"/>' for i, h in enumerate(cabecalho))
    if topo:
        cols = cols.replace('width="18"', 'width="30"', 1)
    sheet = (
        '<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
        f'<sheetViews><sheetView workbookViewId="0"><pane ySplit="{cab}" topLeftCell="A{primeira}" state="frozen"/></sheetView></sheetViews>'
        f'<cols>{cols}</cols><sheetData>{"".join(linhas)}</sheetData>'
        f'<autoFilter ref="A{cab}:{col(len(cabecalho)-1)}{cab+LINHAS}"/></worksheet>'
    )
    ns = "http://schemas.openxmlformats.org"
    ct = "application/vnd.openxmlformats-officedocument.spreadsheetml"
    partes = {
        "[Content_Types].xml": f'<Types xmlns="{ns}/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="{ct}.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="{ct}.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="{ct}.styles+xml"/></Types>',
        "_rels/.rels": f'<Relationships xmlns="{ns}/package/2006/relationships"><Relationship Id="rId1" Type="{ns}/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>',
        "xl/workbook.xml": f'<workbook xmlns="{ns}/spreadsheetml/2006/main" xmlns:r="{ns}/officeDocument/2006/relationships"><sheets><sheet name="Controle" sheetId="1" r:id="rId1"/></sheets><calcPr fullCalcOnLoad="1"/></workbook>',
        "xl/_rels/workbook.xml.rels": f'<Relationships xmlns="{ns}/package/2006/relationships"><Relationship Id="rId1" Type="{ns}/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="{ns}/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>',
        "xl/styles.xml": STYLES,
        "xl/worksheets/sheet1.xml": sheet,
    }
    with zipfile.ZipFile(DESTINO / f"{nome}.xlsx", "w", zipfile.ZIP_DEFLATED) as z:
        for caminho, xml in partes.items():
            z.writestr(caminho, xml)

DESTINO.mkdir(parents=True, exist_ok=True)

# Fluxo de caixa: saldo acumulado a partir do saldo inicial em B1
gerar("fluxo-de-caixa",
    ["Data", "Descrição", "Categoria", "Entrada", "Saída", "Saldo"],
    [0, 0, 0, 2, 2, 2],
    [["05/01", "Exemplo: sessão avulsa", "Serviços", 350, None], ["05/01", "Exemplo: aluguel", "Estrutura", None, 4500]],
    {5: '=IF(COUNT(D{r}:E{r})=0,"",$B$1+SUM(D${i}:D{r})-SUM(E${i}:E{r}))'},
    topo=[("Saldo inicial", 10000, 2)])

gerar("precificacao",
    ["Procedimento", "Insumos", "Minutos", "Impostos %", "Cartão %", "Comissão %", "Margem %", "Preço sugerido"],
    [0, 2, 0, 3, 3, 3, 3, 2],
    [["Exemplo: limpeza de pele", 35, 60, 0.08, 0.04, 0.10, 0.25]],
    {7: '=IF(OR(C{r}="",D{r}+E{r}+F{r}+G{r}>=1),"",(B{r}+$B$1*C{r}/60)/(1-D{r}-E{r}-F{r}-G{r}))'},
    topo=[("Custo da hora de atendimento", 100, 2)])

gerar("controle-de-pacotes",
    ["Paciente", "Procedimento", "Data da venda", "Sessões vendidas", "Sessões feitas", "Saldo", "Próxima data"],
    [0, 0, 0, 0, 0, 0, 0],
    [["Exemplo: Maria", "Drenagem", "10/01", 10, 4, None, "02/03"]],
    {5: '=IF(D{r}="","",D{r}-E{r})'})

gerar("controle-de-comissoes",
    ["Data", "Profissional", "Venda", "Valor bruto", "Descontos da base", "Comissão %", "Comissão a pagar"],
    [0, 0, 0, 2, 2, 3, 2],
    [["08/01", "Exemplo: Ana", "Protocolo facial", 1200, 324, 0.10]],
    {6: '=IF(D{r}="","",(D{r}-E{r})*F{r})'})

gerar("funil-de-leads",
    ["Entrada", "Nome", "Origem", "Interesse", "Etapa", "Valor do orçamento", "Próximo contato", "Motivo da perda"],
    [0, 0, 0, 0, 0, 2, 0, 0],
    [["12/01", "Exemplo: Júlia", "Instagram", "Harmonização", "Orçamento enviado", 1800, "15/01", None]],
    {})

print("ok:", sorted(p.name for p in DESTINO.glob("*.xlsx")))
