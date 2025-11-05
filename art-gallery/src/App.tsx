import { useState, useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";

// PrimeReact styles
import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import "primeflex/primeflex.css";

// Custom styles
import "./index.css";

interface Artwork {
  id: number;
  title: string;
  place_of_origin: string;
  artist_display: string;
  inscriptions: string;
  date_start: number;
  date_end: number;
}

export default function App() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [selectedArtworks, setSelectedArtworks] = useState<Artwork[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const rowsPerPage = 12;
  const totalEntries = 130023;

  useEffect(() => {
    // Mock data generation for each page (simulate server pagination)
    const mockData: Artwork[] = Array.from({ length: rowsPerPage }, (_, i) => {
      const id = (currentPage - 1) * rowsPerPage + i + 1;
      return {
        id,
        title: `Artwork Title ${id}`,
        place_of_origin: ["France", "Italy", "Japan", "United States"][
          id % 4
        ],
        artist_display: ["Claude Monet", "Pissarro", "Berthe Morisot", "Piranesi"][
          id % 4
        ],
        inscriptions: "N/A",
        date_start: 1800 + (id % 200),
        date_end: 1800 + (id % 200),
      };
    });
    setArtworks(mockData);
  }, [currentPage]);

  const totalPages = Math.ceil(totalEntries / rowsPerPage);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      setSelectedArtworks([]); // Clear selection when changing page
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gray-50 relative">
      <h1 className="text-2xl font-semibold mb-4 text-center">
        ArticPrime Artwork Table
      </h1>

      <DataTable
        value={artworks}
        rows={rowsPerPage}
        selectionMode="checkbox"
        dataKey="id"
        selection={selectedArtworks}
        onSelectionChange={(e) => setSelectedArtworks(e.value)}
        tableStyle={{ minWidth: "100%" }}
        responsiveLayout="scroll"
      >
        <Column selectionMode="multiple" headerStyle={{ width: "3rem" }} />
        <Column field="title" header="TITLE" sortable />
        <Column field="place_of_origin" header="PLACE OF ORIGIN" sortable />
        <Column field="artist_display" header="ARTIST" sortable />
        <Column field="inscriptions" header="INSCRIPTIONS" sortable />
        <Column field="date_start" header="START DATE" sortable />
        <Column field="date_end" header="END DATE" sortable />
      </DataTable>

      {/* Pagination footer */}
      <div className="flex justify-between items-center mt-4 px-2 text-sm text-gray-700">
        <div>
          Showing {(currentPage - 1) * rowsPerPage + 1} to{" "}
          {Math.min(currentPage * rowsPerPage, totalEntries)} of {totalEntries} entries
        </div>
        <div className="flex items-center gap-2">
          <Button
            label="Previous"
            className="p-button-text p-button-sm"
            disabled={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
          />
          {[1, 2, 3, 4, 5].map((num) => (
            <Button
              key={num}
              label={num.toString()}
              className={`p-button-text p-button-sm ${
                currentPage === num ? "p-button-outlined p-button-primary" : ""
              }`}
              onClick={() => handlePageChange(num)}
            />
          ))}
          <Button
            label="Next"
            className="p-button-text p-button-sm"
            disabled={currentPage === totalPages}
            onClick={() => handlePageChange(currentPage + 1)}
          />
        </div>
      </div>

      {/* Floating overlay for selection */}
      {selectedArtworks.length > 0 && (
        <div
          className="fixed bottom-4 right-4 bg-white shadow-lg rounded-2xl p-4 border
          border-gray-200 flex items-center gap-4 animate-fadeIn"
        >
          <span className="font-medium text-gray-700">
            {selectedArtworks.length} artwork
            {selectedArtworks.length > 1 ? "s" : ""} selected
          </span>
          <Button
            label="Clear"
            icon="pi pi-times"
            className="p-button-text p-button-sm"
            onClick={() => setSelectedArtworks([])}
          />
        </div>
      )}
    </div>
  );
}
