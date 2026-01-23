import React, { useState } from 'react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Badge, { 
  ProjectTypeBadge, 
  PerformanceLevelBadge, 
  StatusBadge,
  GradeBadge,
  PriorityBadge
} from '../components/common/Badge';

/**
 * Component Showcase Page
 * Displays all reusable components with their variants
 * Useful for:
 * - Testing components
 * - Showing progress to supervisor
 * - Reference guide for development
 */
const ComponentShowcase: React.FC = () => {
  // State for interactive demos
  const [buttonLoading, setButtonLoading] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState(['health', 'education']);

  /**
   * Simulate button loading
   */
  const handleLoadingDemo = () => {
    setButtonLoading(true);
    setTimeout(() => {
      setButtonLoading(false);
      alert('Action completed!');
    }, 2000);
  };

  /**
   * Remove category badge
   */
  const removeCategory = (category: string) => {
    setSelectedCategories(prev => prev.filter(c => c !== category));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            CBC Idea Bank - Component Showcase
          </h1>
          <p className="text-lg text-gray-600">
            Reusable UI components for the Ministry of Education platform
          </p>
        </div>

        {/* ============================================ */}
        {/* BUTTON COMPONENTS */}
        {/* ============================================ */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500">
            Button Components
          </h2>

          {/* Button Variants */}
          <Card className="mb-6">
            <Card.Header>
              <h3 className="text-lg font-semibold">Button Variants</h3>
            </Card.Header>
            <Card.Body>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary">Primary Button</Button>
                <Button variant="secondary">Secondary Button</Button>
                <Button variant="danger">Danger Button</Button>
                <Button variant="success">Success Button</Button>
                <Button variant="ghost">Ghost Button</Button>
              </div>
            </Card.Body>
          </Card>

          {/* Button Sizes */}
          <Card className="mb-6">
            <Card.Header>
              <h3 className="text-lg font-semibold">Button Sizes</h3>
            </Card.Header>
            <Card.Body>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" size="small">Small Button</Button>
                <Button variant="primary" size="medium">Medium Button</Button>
                <Button variant="primary" size="large">Large Button</Button>
              </div>
            </Card.Body>
          </Card>

          {/* Button States */}
          <Card className="mb-6">
            <Card.Header>
              <h3 className="text-lg font-semibold">Button States</h3>
            </Card.Header>
            <Card.Body>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary">Normal State</Button>
                <Button variant="primary" disabled>Disabled State</Button>
                <Button 
                  variant="primary" 
                  loading={buttonLoading}
                  onClick={handleLoadingDemo}
                >
                  {buttonLoading ? 'Processing...' : 'Click to Load'}
                </Button>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Click "Click to Load" to see loading state demo
              </p>
            </Card.Body>
          </Card>

          {/* Full Width Button */}
          <Card>
            <Card.Header>
              <h3 className="text-lg font-semibold">Full Width Button</h3>
            </Card.Header>
            <Card.Body>
              <Button variant="primary" fullWidth>
                Submit Project to MOE Database
              </Button>
            </Card.Body>
          </Card>
        </section>

        {/* ============================================ */}
        {/* CARD COMPONENTS */}
        {/* ============================================ */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-green-500">
            Card Components
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Simple Card */}
            <Card>
              <Card.Body>
                <h3 className="text-lg font-semibold mb-2">Simple Card</h3>
                <p className="text-gray-600">
                  Basic card with default styling. Used for containing related content.
                </p>
              </Card.Body>
            </Card>

            {/* Card with Sections */}
            <Card>
              <Card.Header>
                <h3 className="font-semibold">Card with Sections</h3>
              </Card.Header>
              <Card.Body>
                <p className="text-gray-600 text-sm">
                  This card demonstrates Header, Body, and Footer sections.
                </p>
              </Card.Body>
              <Card.Footer>
                <Button variant="ghost" size="small">View Details →</Button>
              </Card.Footer>
            </Card>

            {/* Elevated Card */}
            <Card variant="elevated">
              <Card.Body>
                <h3 className="text-lg font-semibold mb-2">Elevated Card</h3>
                <p className="text-gray-600">
                  Card with shadow effect. Appears raised above the page.
                </p>
              </Card.Body>
            </Card>

            {/* Hoverable Card */}
            <Card 
              hoverable 
              onClick={() => alert('Card clicked!')}
            >
              <Card.Body>
                <h3 className="text-lg font-semibold mb-2">Hoverable Card</h3>
                <p className="text-gray-600">
                  Interactive card with hover effects. Click to test!
                </p>
              </Card.Body>
            </Card>

            {/* Stat Card Example */}
            <Card variant="elevated">
              <Card.Body>
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">15</div>
                  <div className="text-sm text-gray-600 mb-1">Projects Submitted</div>
                  <Badge variant="green" size="small">+3 this term ↑</Badge>
                </div>
              </Card.Body>
            </Card>

            {/* Project Card Example */}
            <Card hoverable>
              <Card.Body>
                <div className="flex gap-2 mb-3">
                  <ProjectTypeBadge type="action_research" />
                  <GradeBadge grade={11} />
                </div>
                <h3 className="text-lg font-semibold mb-2">
                  Community Water Sanitation
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  By Mary Wanjiku Kamau
                </p>
                <div className="flex gap-2">
                  <StatusBadge status="evaluated" />
                  <PerformanceLevelBadge level="exceeds" />
                </div>
              </Card.Body>
              <Card.Footer>
                <Button variant="ghost" size="small" fullWidth>
                  View Project →
                </Button>
              </Card.Footer>
            </Card>

          </div>
        </section>

        {/* ============================================ */}
        {/* BADGE COMPONENTS */}
        {/* ============================================ */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-purple-500">
            Badge Components
          </h2>

          {/* Badge Variants (Colors) */}
          <Card className="mb-6">
            <Card.Header>
              <h3 className="text-lg font-semibold">Badge Color Variants</h3>
            </Card.Header>
            <Card.Body>
              <div className="flex flex-wrap gap-2">
                <Badge variant="blue">Blue Badge</Badge>
                <Badge variant="green">Green Badge</Badge>
                <Badge variant="red">Red Badge</Badge>
                <Badge variant="orange">Orange Badge</Badge>
                <Badge variant="amber">Amber Badge</Badge>
                <Badge variant="gray">Gray Badge</Badge>
                <Badge variant="purple">Purple Badge</Badge>
                <Badge variant="teal">Teal Badge</Badge>
                <Badge variant="indigo">Indigo Badge</Badge>
              </div>
            </Card.Body>
          </Card>

          {/* Badge Sizes */}
          <Card className="mb-6">
            <Card.Header>
              <h3 className="text-lg font-semibold">Badge Sizes</h3>
            </Card.Header>
            <Card.Body>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="blue" size="small">Small</Badge>
                <Badge variant="blue" size="medium">Medium</Badge>
                <Badge variant="blue" size="large">Large</Badge>
              </div>
            </Card.Body>
          </Card>

          {/* Dot Badges */}
          <Card className="mb-6">
            <Card.Header>
              <h3 className="text-lg font-semibold">Dot Badges (Status Indicators)</h3>
            </Card.Header>
            <Card.Body>
              <div className="flex flex-wrap gap-2">
                <Badge variant="green" dot>Active</Badge>
                <Badge variant="orange" dot>Pending</Badge>
                <Badge variant="red" dot>Overdue</Badge>
                <Badge variant="gray" dot>Inactive</Badge>
              </div>
            </Card.Body>
          </Card>

          {/* Removable Badges */}
          <Card className="mb-6">
            <Card.Header>
              <h3 className="text-lg font-semibold">Removable Badges (Interactive)</h3>
            </Card.Header>
            <Card.Body>
              <p className="text-sm text-gray-600 mb-3">
                Click the × to remove a category
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedCategories.includes('health') && (
                  <Badge variant="teal" removable onRemove={() => removeCategory('health')}>
                    Health
                  </Badge>
                )}
                {selectedCategories.includes('education') && (
                  <Badge variant="indigo" removable onRemove={() => removeCategory('education')}>
                    Education
                  </Badge>
                )}
                {selectedCategories.length === 0 && (
                  <p className="text-gray-500 text-sm">All categories removed</p>
                )}
              </div>
              {selectedCategories.length === 0 && (
                <Button 
                  variant="secondary" 
                  size="small" 
                  className="mt-3"
                  onClick={() => setSelectedCategories(['health', 'education'])}
                >
                  Reset Categories
                </Button>
              )}
            </Card.Body>
          </Card>

          {/* Specialized Badges - Project Types */}
          <Card className="mb-6">
            <Card.Header>
              <h3 className="text-lg font-semibold">CBC Project Type Badges</h3>
            </Card.Header>
            <Card.Body>
              <div className="flex flex-wrap gap-2">
                <ProjectTypeBadge type="action_research" />
                <ProjectTypeBadge type="social_enterprise" />
              </div>
            </Card.Body>
          </Card>

          {/* Specialized Badges - Performance Levels */}
          <Card className="mb-6">
            <Card.Header>
              <h3 className="text-lg font-semibold">MOE Performance Level Badges</h3>
            </Card.Header>
            <Card.Body>
              <div className="flex flex-wrap gap-2">
                <PerformanceLevelBadge level="exceeds" />
                <PerformanceLevelBadge level="meets" />
                <PerformanceLevelBadge level="approaches" />
                <PerformanceLevelBadge level="below" />
              </div>
              <p className="text-sm text-gray-600 mt-3">
                Based on MOE rubric scoring system (Strand 3.0 & 4.0)
              </p>
            </Card.Body>
          </Card>

          {/* Specialized Badges - Status */}
          <Card className="mb-6">
            <Card.Header>
              <h3 className="text-lg font-semibold">Project Status Badges</h3>
            </Card.Header>
            <Card.Body>
              <div className="flex flex-wrap gap-2">
                <StatusBadge status="draft" />
                <StatusBadge status="submitted" />
                <StatusBadge status="under_review" />
                <StatusBadge status="evaluated" />
                <StatusBadge status="published" />
                <StatusBadge status="revision_requested" />
              </div>
            </Card.Body>
          </Card>

          {/* Specialized Badges - Priority & Grade */}
          <Card>
            <Card.Header>
              <h3 className="text-lg font-semibold">Other Specialized Badges</h3>
            </Card.Header>
            <Card.Body>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Priority Badges:</p>
                  <div className="flex flex-wrap gap-2">
                    <PriorityBadge priority="urgent" />
                    <PriorityBadge priority="normal" />
                    <PriorityBadge priority="low" />
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Grade Level Badges:</p>
                  <div className="flex flex-wrap gap-2">
                    <GradeBadge grade={10} />
                    <GradeBadge grade={11} />
                    <GradeBadge grade={12} />
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </section>

        {/* ============================================ */}
        {/* COMBINED USAGE EXAMPLE */}
        {/* ============================================ */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-orange-500">
            Real-World Usage Examples
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Student Dashboard Stat Card */}
            <Card variant="elevated">
              <Card.Header>
                <h3 className="font-semibold">Student Dashboard - Stat Card</h3>
              </Card.Header>
              <Card.Body>
                <div className="text-center">
                  <div className="text-5xl font-bold text-blue-600 mb-3">3.4</div>
                  <div className="text-base text-gray-700 mb-2">Average Score</div>
                  <Badge variant="green">+0.2 improvement ↑</Badge>
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <Button variant="primary" size="small" fullWidth>
                      View Progress Details
                    </Button>
                  </div>
                </div>
              </Card.Body>
            </Card>

            {/* Teacher Evaluation Queue Item */}
            <Card hoverable>
              <Card.Header>
                <h3 className="font-semibold">Teacher Queue - Evaluation Item</h3>
              </Card.Header>
              <Card.Body>
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">
                      Community Water Sanitation Initiative
                    </h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Mary Wanjiku • Grade 11A • ABC Secondary
                    </p>
                  </div>
                  <PriorityBadge priority="urgent" />
                </div>
                <div className="flex gap-2 mb-3">
                  <ProjectTypeBadge type="action_research" />
                  <StatusBadge status="submitted" />
                </div>
                <div className="text-xs text-gray-500 mb-3">
                  📅 Submitted: 15 Jan 2026 • 📎 8 files
                </div>
              </Card.Body>
              <Card.Footer>
                <div className="flex gap-2">
                  <Button variant="primary" size="small">
                    Start Evaluation
                  </Button>
                  <Button variant="ghost" size="small">
                    View Details
                  </Button>
                </div>
              </Card.Footer>
            </Card>

          </div>
        </section>

        {/* Footer */}
        <div className="text-center text-gray-500 text-sm py-8 border-t">
          <p>CBC Idea Bank Component Library v1.0</p>
          <p className="mt-1">Ministry of Education Kenya • Developed {new Date().getFullYear()}</p>
        </div>

      </div>
    </div>
  );
};

export default ComponentShowcase;