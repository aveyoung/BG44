import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Settings,
  Image,
  FileText,
  Search,
  Upload,
  Trash2,
  Save,
  Eye,
  Code,
  Lock,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Admin() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("content");
  const [selectedPage, setSelectedPage] = useState("Home");
  const queryClient = useQueryClient();

  // Check authentication
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const currentUser = await base44.auth.me();
        if (currentUser.role !== "admin") {
          base44.auth.redirectToLogin();
        }
        setUser(currentUser);
      } catch (error) {
        base44.auth.redirectToLogin();
      }
    };
    checkAuth();
  }, []);

  // Fetch all entities
  const { data: pageContent = [] } = useQuery({
    queryKey: ["pageContent"],
    queryFn: () => base44.entities.PageContent.list(),
  });

  const { data: seoMetadata = [] } = useQuery({
    queryKey: ["seoMetadata"],
    queryFn: () => base44.entities.SEOMetadata.list(),
  });

  const { data: siteSettings = [] } = useQuery({
    queryKey: ["siteSettings"],
    queryFn: () => base44.entities.SiteSettings.list(),
  });

  const { data: siteImages = [] } = useQuery({
    queryKey: ["siteImages"],
    queryFn: () => base44.entities.SiteImages.list(),
  });

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex items-center gap-3">
          <Lock className="w-6 h-6 animate-pulse" />
          <p className="text-lg">Checking authentication...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-[#001F3F] mb-2">
                Website Admin Dashboard
              </h1>
              <p className="text-gray-600">
                Manage content, images, SEO, and site settings
              </p>
            </div>
            <Badge className="bg-[#00BFFF] text-white px-4 py-2">
              {user.email}
            </Badge>
          </div>
        </div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="content" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Page Content
            </TabsTrigger>
            <TabsTrigger value="images" className="flex items-center gap-2">
              <Image className="w-4 h-4" />
              Images
            </TabsTrigger>
            <TabsTrigger value="seo" className="flex items-center gap-2">
              <Search className="w-4 h-4" />
              SEO Management
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Site Settings
            </TabsTrigger>
          </TabsList>

          {/* Page Content Tab */}
          <TabsContent value="content">
            <ContentManager
              pageContent={pageContent}
              selectedPage={selectedPage}
              setSelectedPage={setSelectedPage}
            />
          </TabsContent>

          {/* Images Tab */}
          <TabsContent value="images">
            <ImageManager siteImages={siteImages} />
          </TabsContent>

          {/* SEO Tab */}
          <TabsContent value="seo">
            <SEOManager
              seoMetadata={seoMetadata}
              selectedPage={selectedPage}
              setSelectedPage={setSelectedPage}
            />
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <SettingsManager siteSettings={siteSettings} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

// Content Manager Component
function ContentManager({ pageContent, selectedPage, setSelectedPage }) {
  const queryClient = useQueryClient();
  const [editingContent, setEditingContent] = useState(null);

  const pages = ["Home", "Services", "About", "Contact", "Locations"];
  const currentPageContent = pageContent.filter(
    (item) => item.page_name === selectedPage
  );

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.PageContent.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pageContent"] });
      setEditingContent(null);
    },
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.PageContent.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pageContent"] });
      setEditingContent(null);
    },
  });

  const handleSave = (content) => {
    if (content.id) {
      updateMutation.mutate({ id: content.id, data: content });
    } else {
      createMutation.mutate(content);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Edit Page Content</span>
            <Select value={selectedPage} onValueChange={setSelectedPage}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {pages.map((page) => (
                  <SelectItem key={page} value={page}>
                    {page}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {currentPageContent.map((content) => (
              <Card key={content.id} className="border-2">
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="font-bold">{content.section_key}</Label>
                      <Badge>{content.content_type}</Badge>
                    </div>
                    {editingContent?.id === content.id ? (
                      <>
                        <Textarea
                          value={editingContent.content_value}
                          onChange={(e) =>
                            setEditingContent({
                              ...editingContent,
                              content_value: e.target.value,
                            })
                          }
                          rows={5}
                        />
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleSave(editingContent)}
                            className="bg-[#00BFFF]"
                          >
                            <Save className="w-4 h-4 mr-2" />
                            Save
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => setEditingContent(null)}
                          >
                            Cancel
                          </Button>
                        </div>
                      </>
                    ) : (
                      <>
                        <p className="text-gray-700 text-sm">
                          {content.content_value}
                        </p>
                        <Button
                          variant="outline"
                          onClick={() => setEditingContent(content)}
                        >
                          <FileText className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Image Manager Component
function ImageManager({ siteImages }) {
  const queryClient = useQueryClient();
  const [uploading, setUploading] = useState(false);
  const [newImage, setNewImage] = useState({
    image_name: "",
    image_category: "other",
    alt_text: "",
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.SiteImages.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["siteImages"] });
      setNewImage({ image_name: "", image_category: "other", alt_text: "" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.SiteImages.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["siteImages"] });
    },
  });

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Check file size (1MB = 1048576 bytes)
    if (file.size > 1048576) {
      alert("File size must be less than 1MB");
      return;
    }

    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      await createMutation.mutateAsync({
        ...newImage,
        image_url: file_url,
        file_size: file.size,
      });
      alert("Image uploaded successfully!");
    } catch (error) {
      alert("Error uploading image: " + error.message);
    }
    setUploading(false);
  };

  return (
    <div className="space-y-6">
      {/* Upload Section */}
      <Card>
        <CardHeader>
          <CardTitle>Upload New Image</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <Label>Image Name</Label>
              <Input
                value={newImage.image_name}
                onChange={(e) =>
                  setNewImage({ ...newImage, image_name: e.target.value })
                }
                placeholder="e.g., Hero Background 2024"
              />
            </div>
            <div>
              <Label>Category</Label>
              <Select
                value={newImage.image_category}
                onValueChange={(value) =>
                  setNewImage({ ...newImage, image_category: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hero">Hero</SelectItem>
                  <SelectItem value="services">Services</SelectItem>
                  <SelectItem value="testimonials">Testimonials</SelectItem>
                  <SelectItem value="gallery">Gallery</SelectItem>
                  <SelectItem value="backgrounds">Backgrounds</SelectItem>
                  <SelectItem value="logos">Logos</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Alt Text (for SEO)</Label>
              <Input
                value={newImage.alt_text}
                onChange={(e) =>
                  setNewImage({ ...newImage, alt_text: e.target.value })
                }
                placeholder="Describe the image for accessibility"
              />
            </div>
            <div>
              <Label>Upload Image (Max 1MB)</Label>
              <Input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                disabled={uploading || !newImage.image_name}
              />
            </div>
            {uploading && <p className="text-sm text-gray-500">Uploading...</p>}
          </div>
        </CardContent>
      </Card>

      {/* Image Gallery */}
      <Card>
        <CardHeader>
          <CardTitle>Image Gallery</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {siteImages.map((image) => (
              <Card key={image.id} className="overflow-hidden">
                <img
                  src={image.image_url}
                  alt={image.alt_text}
                  className="w-full h-32 object-cover"
                />
                <CardContent className="p-3">
                  <p className="font-semibold text-sm truncate">
                    {image.image_name}
                  </p>
                  <Badge className="text-xs mt-2">{image.image_category}</Badge>
                  <p className="text-xs text-gray-500 mt-2">
                    {(image.file_size / 1024).toFixed(0)}KB
                  </p>
                  <div className="flex gap-2 mt-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigator.clipboard.writeText(image.image_url)}
                    >
                      Copy URL
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => deleteMutation.mutate(image.id)}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// SEO Manager Component
function SEOManager({ seoMetadata, selectedPage, setSelectedPage }) {
  const queryClient = useQueryClient();
  const [editingSEO, setEditingSEO] = useState(null);

  const pages = ["Home", "Services", "About", "Contact", "Locations"];
  const currentSEO = seoMetadata.find((item) => item.page_name === selectedPage);

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.SEOMetadata.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["seoMetadata"] });
      setEditingSEO(null);
    },
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.SEOMetadata.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["seoMetadata"] });
      setEditingSEO(null);
    },
  });

  const handleSave = () => {
    if (currentSEO?.id) {
      updateMutation.mutate({ id: currentSEO.id, data: editingSEO });
    } else {
      createMutation.mutate({ ...editingSEO, page_name: selectedPage });
    }
  };

  useEffect(() => {
    setEditingSEO(currentSEO || {});
  }, [currentSEO, selectedPage]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>SEO Settings</span>
          <Select value={selectedPage} onValueChange={setSelectedPage}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {pages.map((page) => (
                <SelectItem key={page} value={page}>
                  {page}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <Label>Meta Title (50-60 characters)</Label>
            <Input
              value={editingSEO?.meta_title || ""}
              onChange={(e) =>
                setEditingSEO({ ...editingSEO, meta_title: e.target.value })
              }
              placeholder="Page title for search engines"
            />
            <p className="text-xs text-gray-500 mt-1">
              {editingSEO?.meta_title?.length || 0} characters
            </p>
          </div>

          <div>
            <Label>Meta Description (150-160 characters)</Label>
            <Textarea
              value={editingSEO?.meta_description || ""}
              onChange={(e) =>
                setEditingSEO({
                  ...editingSEO,
                  meta_description: e.target.value,
                })
              }
              placeholder="Brief description for search results"
              rows={3}
            />
            <p className="text-xs text-gray-500 mt-1">
              {editingSEO?.meta_description?.length || 0} characters
            </p>
          </div>

          <div>
            <Label>Keywords (comma-separated)</Label>
            <Input
              value={editingSEO?.meta_keywords || ""}
              onChange={(e) =>
                setEditingSEO({ ...editingSEO, meta_keywords: e.target.value })
              }
              placeholder="garage door repair, St Paul, installation"
            />
          </div>

          <div>
            <Label>Open Graph Image URL</Label>
            <Input
              value={editingSEO?.og_image || ""}
              onChange={(e) =>
                setEditingSEO({ ...editingSEO, og_image: e.target.value })
              }
              placeholder="https://..."
            />
          </div>

          <Button onClick={handleSave} className="bg-[#00BFFF]">
            <Save className="w-4 h-4 mr-2" />
            Save SEO Settings
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Settings Manager Component
function SettingsManager({ siteSettings }) {
  const queryClient = useQueryClient();
  const [editingSetting, setEditingSetting] = useState(null);

  const headerScripts = siteSettings.find((s) => s.setting_key === "header_scripts");

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.SiteSettings.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["siteSettings"] });
      setEditingSetting(null);
    },
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.SiteSettings.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["siteSettings"] });
      setEditingSetting(null);
    },
  });

  const handleSave = () => {
    if (headerScripts?.id) {
      updateMutation.mutate({ id: headerScripts.id, data: editingSetting });
    } else {
      createMutation.mutate(editingSetting);
    }
  };

  useEffect(() => {
    setEditingSetting(
      headerScripts || {
        setting_key: "header_scripts",
        setting_value: "",
        description: "Scripts to inject in the <head> tag",
        category: "scripts",
      }
    );
  }, [headerScripts]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Code className="w-5 h-5" />
          Header Scripts & Tracking Codes
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <Label>Header Scripts (Meta Pixels, Google Verification, etc.)</Label>
            <Textarea
              value={editingSetting?.setting_value || ""}
              onChange={(e) =>
                setEditingSetting({
                  ...editingSetting,
                  setting_value: e.target.value,
                })
              }
              placeholder="<script>... or <meta>..."
              rows={10}
              className="font-mono text-sm"
            />
            <p className="text-xs text-gray-500 mt-2">
              Add Google Analytics, Meta Pixel, verification tags, etc. These will
              be injected in the &lt;head&gt; section.
            </p>
          </div>

          <Button onClick={handleSave} className="bg-[#00BFFF]">
            <Save className="w-4 h-4 mr-2" />
            Save Header Scripts
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}