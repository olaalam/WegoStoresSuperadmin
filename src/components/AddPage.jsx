import { useEffect, useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import { useMutation } from "@/hooks/useMutation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Loader2, Save, Check, ChevronsUpDown } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { cn } from "@/lib/utils";

function ComboboxField({
  fieldItem,
  value,
  onChange,
  hasError,
  isOpen,
  onOpenChange,
}) {
  const [searchVal, setSearchVal] = useState("");
  const stringVal = value != null ? String(value) : "";

  const filteredOptions = searchVal.trim()
    ? fieldItem.options?.filter((o) =>
        o.label.toLowerCase().includes(searchVal.toLowerCase())
      )
    : fieldItem.options;

  return (
    <Popover
      open={isOpen}
      onOpenChange={(open) => {
        onOpenChange(open);
        if (!open) setSearchVal("");
      }}
    >
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          className={cn(
            "w-full justify-between font-normal text-left h-10 bg-background",
            hasError && "border-destructive text-destructive"
          )}
        >
          {stringVal
            ? fieldItem.options?.find(
                (option) => String(option.value) === stringVal
              )?.label
            : `Select ${fieldItem.label}...`}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-[var(--radix-popover-trigger-width)] p-0"
        align="start"
      >
        <Command shouldFilter={false}>
          <CommandInput
            placeholder={`Search ${fieldItem.label}...`}
            value={searchVal}
            onValueChange={setSearchVal}
          />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup>
              {filteredOptions?.map((option) => (
                <CommandItem
                  key={option.value}
                  value={String(option.value)}
                  onSelect={() => {
                    const selectedValue = String(option.value);
                    onChange(selectedValue);
                    fieldItem.onChange?.(selectedValue);
                    onOpenChange(false);
                    setSearchVal("");
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      stringVal === String(option.value)
                        ? "opacity-100"
                        : "opacity-0"
                    )}
                  />
                  {option.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

function MultiSelectField({
  fieldItem,
  value = [],
  onChange,
  hasError,
  isOpen,
  onOpenChange,
}) {
  const [searchVal, setSearchVal] = useState("");
  const safeValue = Array.isArray(value) ? value : [];

  const handleToggleOption = (optionValue) => {
    const stringValue = String(optionValue);
    const updatedValue = safeValue.includes(stringValue)
      ? safeValue.filter((v) => v !== stringValue)
      : [...safeValue, stringValue];

    onChange(updatedValue);
    fieldItem.onChange?.(updatedValue);
  };

  const filteredOptions = searchVal.trim()
    ? fieldItem.options?.filter((o) =>
        o.label.toLowerCase().includes(searchVal.toLowerCase())
      )
    : fieldItem.options;

  return (
    <div className="space-y-2">
      <Popover
        open={isOpen}
        onOpenChange={(open) => {
          onOpenChange(open);
          if (!open) setSearchVal("");
        }}
      >
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            className={cn(
              "w-full justify-between font-normal text-left h-10 bg-background",
              hasError && "border-destructive text-destructive"
            )}
          >
            {safeValue.length > 0
              ? `${safeValue.length} selected`
              : `Select ${fieldItem.label}...`}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-[var(--radix-popover-trigger-width)] p-0"
          align="start"
        >
          <Command shouldFilter={false}>
            <CommandInput
              placeholder={`Search ${fieldItem.label}...`}
              value={searchVal}
              onValueChange={setSearchVal}
            />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup>
                {filteredOptions?.map((option) => {
                  const isSelected = safeValue.includes(String(option.value));
                  return (
                    <CommandItem
                      key={option.value}
                      value={String(option.value)}
                      onSelect={() => handleToggleOption(option.value)}
                    >
                      <div className="flex items-center gap-2 w-full cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => {}}
                          className="rounded border-gray-300 text-primary focus:ring-primary h-4 w-4"
                        />
                        <span>{option.label}</span>
                      </div>
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {!fieldItem.hideSelectedValues && safeValue.length > 0 && (
        <div className="flex flex-wrap gap-1.5 p-2 border rounded-md bg-muted/30 max-h-32 overflow-y-auto">
          {safeValue.map((val) => {
            const option = fieldItem.options?.find(
              (o) => String(o.value) === String(val)
            );
            return (
              <span
                key={val}
                className="inline-flex items-center gap-1 bg-primary text-primary-foreground text-xs font-medium px-2 py-1 rounded-sm shadow-sm"
              >
                {option ? option.label : val}
                <button
                  type="button"
                  onClick={() => {
                    const filtered = safeValue.filter((v) => v !== val);
                    onChange(filtered);
                    fieldItem.onChange?.(filtered);
                  }}
                  className="hover:bg-primary-foreground/20 rounded-full w-3 h-3 inline-flex items-center justify-center text-[10px] font-bold"
                >
                  ×
                </button>
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}

const AddPage = ({
  title,
  apiUrl,
  queryKey,
  method,
  fields = [],
  initialData,
  onSuccessAction,
  children,
  transformPayload,
  bypassIdInEdit = false,
}) => {
  const isEdit =
    method?.toUpperCase() === "PUT" ||
    method?.toUpperCase() === "PATCH" ||
    !!(initialData?.id || initialData?._id);
  const navigate = useNavigate();
  const location = useLocation();
  const formMethods = useForm({
    defaultValues: initialData || {},
  });
  const {
    control,
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = formMethods;

  const invalidateKeys = queryKey
    ? Array.isArray(queryKey)
      ? queryKey
      : [queryKey]
    : [];

  const postMutation = useMutation({
    url: apiUrl,
    method: "post",
    invalidateKeys,
    successMessage: "Created successfully",
  });

  const updateMutation = useMutation({
    url: (vars) =>
      bypassIdInEdit
        ? apiUrl
        : `${apiUrl}/${vars.id}`,
    method: method?.toLowerCase() === "patch" ? "patch" : "put",
    invalidateKeys,
    successMessage: "Updated successfully",
  });

  const [openCombobox, setOpenCombobox] = useState({});

  const handleCancel = () => {
    const editMatch = location.pathname.match(/^(\/.*?)\/edit\/([^/]+)$/);
    if (editMatch) {
      navigate(editMatch[1], {
        state: {
          highlightedId: initialData?.id || initialData?._id || editMatch[2],
          pageIndex: location.state?.fromPage,
        },
      });
      return;
    }

    const addMatch = location.pathname.match(/^(\/.*?)\/add$/);
    if (addMatch) {
      navigate(addMatch[1], {
        state: {
          pageIndex: location.state?.fromPage,
        },
      });
      return;
    }

    if (window.history.length <= 2) {
      navigate("/");
    } else {
      navigate(-1);
    }
  };

  const fieldsRef = useRef(fields);
  useEffect(() => {
    fieldsRef.current = fields;
  }, [fields]);

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  const initialDataString = JSON.stringify(initialData);

  useEffect(() => {
    if (initialData) {
      const formattedData = { ...initialData };

      fieldsRef.current.forEach((field) => {
        if (field.type === "date" && initialData[field.name]) {
          try {
            formattedData[field.name] = new Date(initialData[field.name])
              .toISOString()
              .split("T")[0];
          } catch (e) {
            console.error("Error formatting date:", e);
          }
        }
      });

      reset(formattedData, { keepDirtyValues: true });
    }
  }, [initialDataString, reset]);

  const onSubmit = (data) => {
    const payloadToSend = transformPayload ? transformPayload(data) : data;

    if (isEdit && method?.toUpperCase() === "POST") {
      postMutation.mutate(payloadToSend, {
        onSuccess: (res) => onSuccessAction?.(res),
      });
    } else if (isEdit) {
      const itemId = initialData?.id || initialData?._id || data?.id || data?._id;
      updateMutation.mutate(
        {
          id: itemId,
          data: payloadToSend,
        },
        {
          onSuccess: (res) => onSuccessAction?.(res),
        }
      );
    } else {
      postMutation.mutate(payloadToSend, {
        onSuccess: (res) => onSuccessAction?.(res),
      });
    }
  };

  const isLoading = postMutation.isPending || updateMutation.isPending;

  return (
    <Card className="mx-auto shadow-sm">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold tracking-tight capitalize">
          {isEdit ? `Edit ${title}` : `Add ${title}`}
        </CardTitle>
        <CardDescription>Fill in the required details below.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {fields.map((fieldItem) => (
              <div
                key={fieldItem.name}
                className={cn(
                  "space-y-2",
                  fieldItem.fullWidth && "md:col-span-2"
                )}
              >
                <Label htmlFor={fieldItem.name}>
                  {fieldItem.label}{" "}
                  {fieldItem.required && (
                    <span className="text-destructive">*</span>
                  )}
                </Label>

                {fieldItem.type === "select" ||
                fieldItem.type === "combobox" ? (
                  <Controller
                    name={fieldItem.name}
                    control={control}
                    defaultValue={initialData?.[fieldItem.name] || ""}
                    rules={{ required: fieldItem.required }}
                    render={({ field: { onChange, value } }) => (
                      <ComboboxField
                        fieldItem={fieldItem}
                        value={value}
                        onChange={onChange}
                        hasError={!!errors[fieldItem.name]}
                        isOpen={openCombobox[fieldItem.name] || false}
                        onOpenChange={(isOpen) =>
                          setOpenCombobox((prev) => ({
                            ...prev,
                            [fieldItem.name]: isOpen,
                          }))
                        }
                      />
                    )}
                  />
                ) : fieldItem.type === "multi-select" ? (
                  <Controller
                    name={fieldItem.name}
                    control={control}
                    defaultValue={initialData?.[fieldItem.name] || []}
                    rules={{ required: fieldItem.required }}
                    render={({ field: { onChange, value } }) => (
                      <MultiSelectField
                        fieldItem={fieldItem}
                        value={value}
                        onChange={onChange}
                        hasError={!!errors[fieldItem.name]}
                        isOpen={openCombobox[fieldItem.name] || false}
                        onOpenChange={(isOpen) =>
                          setOpenCombobox((prev) => ({
                            ...prev,
                            [fieldItem.name]: isOpen,
                          }))
                        }
                      />
                    )}
                  />
                ) : fieldItem.type === "file" ? (
                  <Controller
                    name={fieldItem.name}
                    control={control}
                    rules={{ required: isEdit ? false : fieldItem.required }}
                    render={({ field: { onChange: formOnChange, value } }) => (
                      <div className="space-y-3">
                        <Input
                          type="file"
                          accept="image/*"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const base64 = await toBase64(file);
                              formOnChange(base64);
                              fieldItem.onChange?.(base64);
                            }
                          }}
                          className={
                            errors[fieldItem.name] ? "border-destructive" : ""
                          }
                        />
                        {value && (
                          <div className="relative w-32 h-32 border rounded-lg overflow-hidden bg-muted">
                            <img
                              src={value}
                              alt="Preview"
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] px-2 py-1">
                              Current
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  />
                ) : fieldItem.type === "switch" ? (
                  <div className="pt-1">
                    <Controller
                      name={fieldItem.name}
                      control={control}
                      defaultValue={false}
                      render={({ field: { onChange: formOnChange, value } }) => (
                        <Switch
                          checked={!!value}
                          onCheckedChange={(checked) => {
                            formOnChange(checked);
                            fieldItem.onChange?.(checked);
                          }}
                        />
                      )}
                    />
                  </div>
                ) : (
                  <Input
                    id={fieldItem.name}
                    type={fieldItem.type || "text"}
                    placeholder={fieldItem.placeholder}
                    step={fieldItem.type === "number" ? "any" : undefined}
                    {...register(fieldItem.name, {
                      required: fieldItem.required,
                      valueAsNumber: fieldItem.type === "number",
                      onChange: (e) => fieldItem.onChange?.(e.target.value),
                    })}
                    className={
                      errors[fieldItem.name] ? "border-destructive" : ""
                    }
                  />
                )}

                {errors[fieldItem.name] && (
                  <p className="text-destructive text-xs">
                    This field is required
                  </p>
                )}
              </div>
            ))}
            {children && (
              <div className="col-span-full">
                {typeof children === "function"
                  ? children(formMethods)
                  : children}
              </div>
            )}
          </div>

          <div className="flex items-center justify-end gap-4 pt-4 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              className="w-full md:w-32"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full md:w-32"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  {isEdit ? "Update" : "Save"}
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default AddPage;
