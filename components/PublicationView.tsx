import React from 'react';
import { Faculty, Publication, PublicationType } from '../types';
import { saveAs } from 'file-saver';
import { Packer, Document, Paragraph, TextRun } from 'docx';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface PublicationViewProps {
  faculty: Faculty;
}

const PublicationView: React.FC<PublicationViewProps> = ({ faculty }) => {
  const { publications } = faculty;

  const handleExport = () => {
    const doc = new Document({
        sections: [{
            children: [
                new Paragraph({
                    children: [
                        new TextRun({
                            text: `Publications for ${faculty.name}`,
                            bold: true,
                            size: 28,
                        }),
                    ],
                }),
                ...publications.flatMap(pub => [
                    new Paragraph({
                        children: [new TextRun({ text: pub.title, bold: true })],
                        spacing: { before: 200 },
                    }),
                    new Paragraph({
                        children: [new TextRun({ text: `Authors: ${pub.authors.join(', ')}` })],
                    }),
                    new Paragraph({
                        children: [new TextRun({ text: `Venue: ${pub.venue}, ${pub.year}` })],
                    }),
                ])
            ],
        }],
    });

    Packer.toBlob(doc).then(blob => {
        saveAs(blob, `${faculty.name}-publications.docx`);
    });
  };

  const publicationsByYear = publications.reduce((acc, pub) => {
    const year = pub.year;
    acc[year] = (acc[year] || 0) + 1;
    return acc;
  }, {} as Record<number, number>);

  const chartData = Object.keys(publicationsByYear).map(year => ({
    year: parseInt(year),
    publications: publicationsByYear[parseInt(year)],
  })).sort((a, b) => a.year - b.year);

  return (
    <div className="bg-card border border-border rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-foreground">Publications for {faculty.name}</h2>
        <button
          onClick={handleExport}
          className="px-4 py-2 text-sm rounded-md bg-primary text-primary-foreground hover:bg-primary/80"
        >
          Export as DOCX
        </button>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-semibold text-foreground mb-4">Publications per Year</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" />
            <YAxis stroke="hsl(var(--muted-foreground))" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                borderColor: 'hsl(var(--border))',
              }}
            />
            <Legend wrapperStyle={{ color: 'hsl(var(--foreground))' }} />
            <Bar dataKey="publications" fill="hsl(var(--primary))" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div>
        {publications.map(pub => (
          <div key={pub.id} className="mb-4 p-4 border border-border rounded-md">
            <h3 className="font-semibold text-lg text-foreground">{pub.title}</h3>
            <p className="text-sm text-muted-foreground">{pub.authors.join(', ')}</p>
            <p className="text-sm text-muted-foreground">{pub.venue}, {pub.year}</p>
            {pub.doi && <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">DOI</a>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PublicationView;
