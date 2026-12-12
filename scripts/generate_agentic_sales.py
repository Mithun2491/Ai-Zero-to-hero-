from pathlib import Path
from csv import DictWriter, DictReader
from collections import defaultdict
from decimal import Decimal
from zipfile import ZipFile, ZIP_DEFLATED
from openpyxl import Workbook, load_workbook
from openpyxl.chart import BarChart, Reference
from docx import Document
from pptx import Presentation

base = Path('public/resources')
base.mkdir(parents=True, exist_ok=True)
source = base / 'Agentic_Sales_Input.csv'
rows = [
 ('2026-01-10','North','Laptop',4,'50000'), ('2026-01-18','South','Monitor',10,'12000'),
 ('2026-02-06','North','Laptop',5,'50000'), ('2026-02-22','West','Monitor',8,'12000'),
 ('2026-03-09','South','Laptop',3,'50000'), ('2026-03-20','West','Monitor',12,'12000'),
]
with source.open('w',newline='',encoding='utf-8') as f:
 w=DictWriter(f,fieldnames=['date','region','product','quantity','unit_price_inr']); w.writeheader()
 for date,region,product,quantity,price in rows: w.writerow(dict(date=date,region=region,product=product,quantity=quantity,unit_price_inr=price))
raw = source.read_bytes()
with source.open(newline='',encoding='utf-8') as f: data=list(DictReader(f))
months=defaultdict(Decimal); products=defaultdict(Decimal)
for row in data:
 amount=Decimal(row['quantity'])*Decimal(row['unit_price_inr']); months[row['date'][:7]]+=amount; products[row['product']]+=amount
assert sum(months.values()) == sum(products.values()) == Decimal('960000')
out=base / 'Agentic_Sales_Reference'; out.mkdir(exist_ok=True)
wb=Workbook(); detail=wb.active; detail.title='Sales'
detail.append(['Date','Region','Product','Quantity','Unit price INR','Revenue INR'])
for i,row in enumerate(data,2): detail.append([row['date'],row['region'],row['product'],int(row['quantity']),float(row['unit_price_inr']),f'=D{i}*E{i}'])
summary=wb.create_sheet('Summary'); summary.append(['Month','Revenue INR'])
for month,total in sorted(months.items()): summary.append([month,float(total)])
summary.append(['Total', '=SUM(B2:B4)']); summary.append([]); summary.append(['Product','Revenue INR'])
for name,total in sorted(products.items()): summary.append([name,float(total)])
chart=BarChart(); chart.title='Monthly revenue (INR)'; chart.add_data(Reference(summary,min_col=2,min_row=1,max_row=4),titles_from_data=True); chart.set_categories(Reference(summary,min_col=1,min_row=2,max_row=4)); summary.add_chart(chart,'D2')
for sheet in wb:
 sheet.freeze_panes='A2'
 for col in sheet.columns: sheet.column_dimensions[col[0].column_letter].width=22
wb.save(out/'Sales_Dashboard.xlsx')
doc=Document(); doc.add_heading('Fictional sales analysis — reference',0); doc.add_paragraph('Prepared deterministically from the supplied fictional CSV; not a live AI result.')
doc.add_paragraph('Revenue total: INR 960,000. Best product: Laptop, INR 600,000. Monthly totals: January INR 320,000; February INR 346,000; March INR 294,000.')
doc.add_paragraph('Verification: quantity × unit price for each row; sum by month and product. Original CSV remains unchanged.'); doc.save(out/'Sales_Report.docx')
prs=Presentation()
for title,body in [('Sales analysis','Fictional data; prepared reference'),('Monthly revenue','January: INR 320,000\nFebruary: INR 346,000\nMarch: INR 294,000'),('Products','Laptop: INR 600,000\nMonitor: INR 360,000'),('Findings','February is highest; March falls by INR 52,000.'),('Verification','Row revenue = quantity × unit price\nMonthly total = product total = INR 960,000')]:
 slide=prs.slides.add_slide(prs.slide_layouts[1]); slide.shapes.title.text=title; slide.placeholders[1].text=body
prs.save(out/'Sales_Presentation.pptx')
(out/'Verification.txt').write_text('Prepared reference; not a live AI result.\n6 valid records; no missing fields.\nMonthly: 320000 + 346000 + 294000 = 960000 INR.\nProducts: Laptop 600000 + Monitor 360000 = 960000 INR.\nOriginal input was not modified; no external action occurred.\n',encoding='utf-8')
assert source.read_bytes()==raw
assert load_workbook(out/'Sales_Dashboard.xlsx')['Sales']['F2'].value=='=D2*E2'
assert len(Presentation(out/'Sales_Presentation.pptx').slides)==5
with ZipFile(base/'Agentic_Sales_Reference.zip','w',ZIP_DEFLATED) as z:
 for path in out.iterdir(): z.write(path,path.name)
print('PASS: 6 source rows, monthly and product totals INR 960000; workbook formulas, five slides, input integrity and reference archive verified.')
