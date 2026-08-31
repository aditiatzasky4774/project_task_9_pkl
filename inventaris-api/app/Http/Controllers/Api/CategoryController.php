<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function index()
    {
        return response()->json(Category::all());
    }

    public function store(Request $request)
    {
        $request->validate(['name' => 'required']);
        $category = Category::create($request->all());
        return response()->json($category, 201);
    }

    public function update(Request $request, $id)
{
    $request->validate([
        'name' => 'required',
    ]);

    $category = Category::findOrFail($id);

    $category->update([
        'name' => $request->name,
        'description' => $request->description,
    ]);

    return response()->json($category);
}

    public function destroy($id)
    {
        Category::destroy($id);
        return response()->json(['message' => 'Kategori berhasil dihapus']);
    }
}