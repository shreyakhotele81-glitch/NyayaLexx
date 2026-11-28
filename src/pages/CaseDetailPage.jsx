import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import CaseDetail from '../components/CaseDetail';
import { getCaseBySlugOrId, getRelatedCasesForItem } from '../data/cases';
import { getBookmarkedIds, toggleCaseBookmark } from '../utils/storage';

export default function CaseDetailPage() {
  const { slug } = useParams();
  const caseItem = getCaseBySlugOrId(slug);
  const [bookmarkedIds, setBookmarkedIds] = useState(() => getBookmarkedIds());

  useEffect(() => {
    window.scrollTo(0, 0);
    if (caseItem) {
      document.title = `${caseItem.title} (${caseItem.year}) | India's Landmark Cases`;
    } else {
      document.title = "Case Not Found | India's Landmark Cases";
    }
  }, [caseItem]);

  const handleToggleBookmark = (caseId) => {
    toggleCaseBookmark(caseId);
    setBookmarkedIds(getBookmarkedIds());
  };

  if (!caseItem) {
    return (
      <div className="bg-ivory min-h-screen pt-32 pb-20">
        <div className="editorial-container max-w-xl text-center bg-white border border-navy/10 p-12 shadow-editorial">
          <h1 className="font-serif text-3xl text-navy font-semibold mb-3">
            Judgment Record Not Found
          </h1>
          <p className="text-sm text-[var(--text-muted)] mb-6">
            The requested case could not be located in the local archive.
          </p>
          <Link to="/explore" className="btn-primary">
            <ArrowLeft className="w-4 h-4" />
            Explore All Cases
          </Link>
        </div>
      </div>
    );
  }

  const relatedCases = getRelatedCasesForItem(caseItem);

  return (
    <CaseDetail
      caseItem={caseItem}
      relatedCases={relatedCases}
      isBookmarked={bookmarkedIds.includes(caseItem.id)}
      onToggleBookmark={handleToggleBookmark}
    />
  );
}
