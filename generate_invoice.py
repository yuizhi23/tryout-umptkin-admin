import os
import shutil
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
pdf_public_path = os.path.join(BASE_DIR, 'public', 'INVOICE_TRYOUT_UMPTKIN.pdf')
pdf_workspace_path = os.path.join(BASE_DIR, 'INVOICE_TRYOUT_UMPTKIN.pdf')
pdf_2027_public_path = os.path.join(BASE_DIR, 'public', 'INVOICE_TRYOUT_UMPTKIN_2027.pdf')
pdf_2027_workspace_path = os.path.join(BASE_DIR, 'INVOICE_TRYOUT_UMPTKIN_2027.pdf')

def build_invoice():
    doc = SimpleDocTemplate(
        pdf_public_path,
        pagesize=A4,
        leftMargin=42,
        rightMargin=42,
        topMargin=28,
        bottomMargin=24
    )

    styles = getSampleStyleSheet()

    # Palette: Minimalist Modern Slate & Teal + Alert Crimson
    dark_ink = colors.HexColor('#0F172A')
    muted_ink = colors.HexColor('#64748B')
    body_ink = colors.HexColor('#334155')
    accent = colors.HexColor('#0F766E')
    accent_soft = colors.HexColor('#F0FDFA')
    surface = colors.HexColor('#F8FAFC')
    border_col = colors.HexColor('#E2E8F0')
    danger_dark = colors.HexColor('#991B1B')
    danger_accent = colors.HexColor('#DC2626')
    danger_bg = colors.HexColor('#FEF2F2')
    danger_border = colors.HexColor('#FECACA')

    title_style = ParagraphStyle(
        'InvTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=24,
        leading=28,
        textColor=dark_ink,
        spaceAfter=2
    )

    proj_style = ParagraphStyle(
        'ProjSub',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=13,
        textColor=accent
    )

    meta_right = ParagraphStyle(
        'MetaRight',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=13,
        alignment=2,
        textColor=body_ink
    )

    section_label = ParagraphStyle(
        'SecLabel',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=7.5,
        leading=10,
        textColor=muted_ink,
        spaceAfter=3
    )

    section_heading = ParagraphStyle(
        'SecHeading',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=13,
        textColor=dark_ink,
        spaceAfter=5
    )

    party_name = ParagraphStyle(
        'PartyName',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=14,
        textColor=dark_ink
    )

    party_sub = ParagraphStyle(
        'PartySub',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        textColor=muted_ink
    )

    th_left = ParagraphStyle(
        'THL',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8,
        leading=10,
        textColor=colors.white
    )

    th_center = ParagraphStyle('THC', parent=th_left, alignment=1)
    th_right = ParagraphStyle('THR', parent=th_left, alignment=2)

    td_bold = ParagraphStyle(
        'TDB',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.5,
        leading=12,
        textColor=dark_ink
    )

    td_text = ParagraphStyle(
        'TDT',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8,
        leading=11.5,
        textColor=body_ink
    )

    td_center = ParagraphStyle('TDC', parent=td_text, alignment=1)
    td_right = ParagraphStyle('TDR', parent=td_bold, alignment=2)

    total_lbl = ParagraphStyle(
        'TotalLbl',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=13,
        alignment=2,
        textColor=dark_ink
    )

    total_amt = ParagraphStyle(
        'TotalAmt',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=12.5,
        leading=15,
        alignment=2,
        textColor=accent
    )

    note_style = ParagraphStyle(
        'NoteStyle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8,
        leading=12,
        textColor=body_ink
    )

    warn_title = ParagraphStyle(
        'WarnTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9,
        leading=12,
        textColor=danger_dark,
        spaceAfter=4
    )

    warn_body = ParagraphStyle(
        'WarnBody',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=7.8,
        leading=11.5,
        textColor=danger_dark
    )

    td_due = ParagraphStyle(
        'TDDue',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8,
        leading=11.5,
        alignment=1,
        textColor=danger_dark
    )

    story = []

    # 1. TOP HEADER (Minimalist Modern)
    header_data = [
        [
            Paragraph('INVOICE', title_style),
            Paragraph(
                'No. Invoice: <b>INV/2026/XII/UMPTKIN-001</b><br/>'
                'Tanggal Invoice: <b>16 Desember 2026</b><br/>'
                'Jatuh Tempo: <b>16 Des (DP) &amp; 19 Des 2026 (Pelunasan)</b><br/>'
                'Status Pembayaran: <font color="#B45309"><b>Menunggu Pembayaran DP 50%</b></font>',
                meta_right
            )
        ],
        [
            Paragraph('Proyek Pengembangan Website Tryout UMPTKIN 2027', proj_style),
            Paragraph('', meta_right)
        ]
    ]
    t_header = Table(header_data, colWidths=[275, 236])
    t_header.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(t_header)
    story.append(Spacer(1, 6))
    story.append(HRFlowable(width='100%', thickness=1.5, color=accent, spaceAfter=10))

    # 2. IDENTITAS PENYEDIA JASA & KLIEN
    parties_data = [
        [
            Paragraph('PENYEDIA JASA', section_label),
            Paragraph('DITUJUKAN KEPADA (KLIEN)', section_label)
        ],
        [
            Paragraph('Yukie Kiyoshi', party_name),
            Paragraph('Lenny Agustin, S. Pd.', party_name)
        ],
        [
            Paragraph('Pengembang Website', party_sub),
            Paragraph('WhatsApp: 0882-4785-4631', party_sub)
        ]
    ]
    t_parties = Table(parties_data, colWidths=[255, 256])
    t_parties.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('TOPPADDING', (0,0), (-1,-1), 1),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(t_parties)
    story.append(Spacer(1, 11))

    # 3. RINCIAN BIAYA
    story.append(Paragraph('RINCIAN BIAYA', section_heading))
    cost_data = [
        [
            Paragraph('No', th_center),
            Paragraph('Deskripsi Pekerjaan / Item', th_left),
            Paragraph('Biaya', th_right)
        ],
        [
            Paragraph('1', td_center),
            Paragraph(
                '<b>Jasa Pembuatan Website</b><br/>'
                '<font color="#64748B" size="7.5">Pengembangan Website Tryout UMPTKIN 2027 (akses online &amp; source code)</font>',
                td_text
            ),
            Paragraph('Rp1.000.000', td_right)
        ],
        [
            Paragraph('2', td_center),
            Paragraph(
                '<b>Pengadaan Domain</b><br/>'
                '<font color="#64748B" size="7.5">Registrasi dan konfigurasi domain website</font>',
                td_text
            ),
            Paragraph('Rp200.000', td_right)
        ],
        [
            Paragraph('3', td_center),
            Paragraph(
                '<b>Input Soal Tryout (7 Kali)</b><br/>'
                '<font color="#64748B" size="7.5">Penginputan paket soal &amp; materi tryout sebanyak 7 kali (berlaku hingga Juni 2027)</font>',
                td_text
            ),
            Paragraph('<font color="#0F766E">Termasuk</font>', td_right)
        ],
        [
            Paragraph('', td_center),
            Paragraph('TOTAL BIAYA', total_lbl),
            Paragraph('Rp1.200.000', total_amt)
        ]
    ]
    t_cost = Table(cost_data, colWidths=[34, 357, 120])
    t_cost.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), accent),
        ('BACKGROUND', (0,1), (-1,1), colors.white),
        ('BACKGROUND', (0,2), (-1,2), surface),
        ('BACKGROUND', (0,3), (-1,3), colors.white),
        ('BACKGROUND', (0,4), (-1,4), accent_soft),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('LINEBELOW', (0,0), (-1,3), 0.5, border_col),
        ('LINEABOVE', (0,4), (-1,4), 1, accent),
        ('LINEBELOW', (0,4), (-1,4), 1.5, accent),
        ('BOX', (0,0), (-1,3), 0.5, border_col),
        ('TOPPADDING', (0,0), (-1,-1), 5.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5.5),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(t_cost)
    story.append(Spacer(1, 10))

    # 4. SISTEM & JADWAL PEMBAYARAN
    story.append(Paragraph('SISTEM &amp; JADWAL PEMBAYARAN', section_heading))
    pay_sched_data = [
        [
            Paragraph('Tahap', th_left),
            Paragraph('Keterangan', th_left),
            Paragraph('Jatuh Tempo', th_center),
            Paragraph('Nominal', th_right)
        ],
        [
            Paragraph('<b>DP 50%</b>', td_bold),
            Paragraph('Dibayarkan di awal sebelum pengerjaan dimulai', td_text),
            Paragraph('16 Desember 2026', td_due),
            Paragraph('Rp600.000', td_right)
        ],
        [
            Paragraph('<b>Pelunasan 50%</b>', td_bold),
            Paragraph('Wajib dilunasi maksimal pada tanggal jatuh tempo (termasuk masa testing)', td_text),
            Paragraph('19 Desember 2026', td_due),
            Paragraph('Rp600.000', td_right)
        ]
    ]
    t_sched = Table(pay_sched_data, colWidths=[92, 224, 105, 90])
    t_sched.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), dark_ink),
        ('BACKGROUND', (0,1), (-1,1), colors.white),
        ('BACKGROUND', (0,2), (-1,2), surface),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('GRID', (0,0), (-1,-1), 0.5, border_col),
        ('TOPPADDING', (0,0), (-1,-1), 5.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5.5),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(t_sched)
    story.append(Spacer(1, 10))

    # 5. KETENTUAN & INFORMASI REKENING PEMBAYARAN
    bottom_data = [
        [
            Paragraph(
                '<b>KETENTUAN PROYEK</b><br/>'
                '• Estimasi pengerjaan <b>2 hari</b> setelah DP diterima.<br/>'
                '• Klien mendapatkan waktu <b>2 hari</b> untuk mencoba dan melakukan testing fitur.<br/>'
                '• Termasuk <b>input soal tryout sebanyak 7 kali</b> berlaku hingga <b>Juni 2027</b> (diinput setelah tim klien menyelesaikan penyusunan soal).<br/>'
                '• Termasuk <b>2 kali revisi</b>.<br/>'
                '• Domain senilai Rp200.000 termasuk dalam rincian biaya.<br/>'
                '• Hasil akhir berupa website yang dapat diakses secara online beserta source code.',
                note_style
            ),
            Paragraph(
                '<b>INFORMASI REKENING PEMBAYARAN</b><br/>'
                'Pembayaran dapat dilakukan melalui transfer ke:<br/><br/>'
                '• Bank: <b>BCA</b><br/>'
                '• Nomor Rekening: <font color="#0F766E" size="9.5"><b>6631276081</b></font><br/>'
                '• Atas Nama: <b>Yukie Kiyoshi</b><br/><br/>'
                '<font color="#64748B" size="7.5">Mohon mengirimkan bukti transfer setelah pembayaran dilakukan untuk memulai atau menyelesaikan tahap pengerjaan.</font>',
                note_style
            )
        ]
    ]
    t_bottom = Table(bottom_data, colWidths=[286, 225])
    t_bottom.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), surface),
        ('BOX', (0,0), (-1,-1), 0.75, border_col),
        ('LINEBEFORE', (1,0), (1,0), 0.75, border_col),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('TOPPADDING', (0,0), (-1,-1), 8),
        ('BOTTOMPADDING', (0,0), (-1,-1), 8),
        ('LEFTPADDING', (0,0), (-1,-1), 10),
        ('RIGHTPADDING', (0,0), (-1,-1), 10),
    ]))
    story.append(t_bottom)
    story.append(Spacer(1, 10))

    # 6. PERINGATAN TEGAS KETERLAMBATAN PEMBAYARAN
    warn_data = [
        [
            Paragraph('PERINGATAN TEGAS: KETEPATAN WAKTU PEMBAYARAN', warn_title)
        ],
        [
            Paragraph(
                '<b>Dengan segala hormat, pembayaran WAJIB diselesaikan tepat waktu sesuai jadwal yang disepakati '
                '(DP: 16 Desember 2026 &amp; Pelunasan: 19 Desember 2026). Keterlambatan pembayaran tidak dapat ditoleransi dengan alasan apa pun.</b><br/>'
                '• <b>Keterlambatan DP (&gt; 16 Desember 2026):</b> Pengerjaan proyek tidak akan dimulai dan jadwal penyelesaian otomatis bergeser atau dibatalkan.<br/>'
                '• <b>Keterlambatan Pelunasan (&gt; 19 Desember 2026):</b> Akses website &amp; domain akan <b>langsung dinonaktifkan sementara (suspend)</b>, '
                'penyerahan <i>source code</i> ditahan, serta layanan revisi dan dukungan teknis dihentikan hingga seluruh tagihan dilunasi.<br/>'
                '• <b>Tindakan Lanjutan (Publikasi &amp; Pelaporan Resmi):</b> Apabila kewajiban pembayaran tetap diabaikan atau tidak menunjukkan iktikad baik '
                'melewati batas jatuh tempo, kami dengan berat hati akan <b>memublikasikan kronologi transaksi secara terbuka di media sosial dan komunitas profesional</b> '
                'sebagai bentuk transparansi, serta <b>melaporkannya secara resmi kepada pihak berwenang</b> sesuai ketentuan hukum yang berlaku.',
                warn_body
            )
        ]
    ]
    t_warn = Table(warn_data, colWidths=[511])
    t_warn.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), danger_bg),
        ('BOX', (0,0), (-1,-1), 0.75, danger_border),
        ('LINEBEFORE', (0,0), (0,-1), 3.5, danger_accent),
        ('TOPPADDING', (0,0), (-1,0), 7),
        ('BOTTOMPADDING', (0,0), (-1,0), 2),
        ('TOPPADDING', (0,1), (-1,1), 2),
        ('BOTTOMPADDING', (0,1), (-1,1), 7),
        ('LEFTPADDING', (0,0), (-1,-1), 11),
        ('RIGHTPADDING', (0,0), (-1,-1), 10),
    ]))
    story.append(t_warn)

    doc.build(story)
    shutil.copyfile(pdf_public_path, pdf_workspace_path)
    shutil.copyfile(pdf_public_path, pdf_2027_public_path)
    shutil.copyfile(pdf_public_path, pdf_2027_workspace_path)
    print(f'Clean invoice PDF generated successfully ({os.path.getsize(pdf_public_path)} bytes).')

if __name__ == '__main__':
    build_invoice()
