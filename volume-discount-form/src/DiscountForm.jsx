import {
    Page,
    Card,
    TextField,
    Button,
    Select,
    InlineStack,
    BlockStack,
    Text,
} from '@shopify/polaris';
import {useForm, useFieldArray, Controller} from 'react-hook-form';
 
export default function DiscountForm() {
    const {
        control,
        register,
        handleSubmit,
        watch,
        formState: {errors},
    } = useForm({
        defaultValues: {
            campaign: '',
            title: 'Buy more and save',
            description: 'Apply for all products in store',
            rules: [
                {
                    title: 'Single',
                    subtitle: 'Standard price',
                    label: '',
                    quantity: 1,
                    discountType: 'none',   // None
                    amount: null,
                },
                {
                    title: 'Duo',
                    subtitle: 'Save 10%',
                    label: 'Popular',
                    quantity: 2,
                    discountType: 'percent', // % discount
                    amount: 10,
                },
            ],
        },
    });

    const {fields, append, remove} = useFieldArray({
        control,
        name: 'rules',
    });

    const rules = watch('rules');
    const formTitle = watch('title');
    const formDescription = watch('description');

    // Thêm Option mới
    const handleAddOption = () => {
        const last = rules[rules.length - 1];
        const nextQuantity = (last?.quantity || 0) + 1;

        append({
            title: '',
            subtitle: '',
            label: '',
            quantity: nextQuantity,
            discountType: 'none',
            amount: null,
        });
    };

    // Map text hiển thị discount type trong preview
    const mapDiscountTypeLabel = (type) => {
        if (type === 'percent') return '% discount';
        if (type === 'each') return 'Discount / each';
        return 'None';
    };

    // Submit form
    const onSubmit = async (data) => {
        if (data.rules.length === 0) {
            alert('Form phải có ít nhất 1 option');
            return;
        }

        // Giả lập call API
        const payload = {
            ...data,
            rules: data.rules.map((r) => ({
                ...r,
                quantity: Number(r.quantity),
                amount: r.amount != null ? Number(r.amount) : null,
            })),
        };

        console.log('Payload gửi API:', payload);

        // fake API
        await new Promise((resolve) => setTimeout(resolve, 800));

        alert('Save thành công (fake API)');
    };

    return (
        <Page title="Volume discount #2">
            <BlockStack gap="500">
                {/* GENERAL */}
                <Card title="General" sectioned>
                    <BlockStack gap="400">
                        <TextField
                            label="Campaign"
                            autoComplete="off"
                            error={errors.campaign && 'Campaign không được trống'}
                            {...register('campaign', {required: true})}
                        />

                        <TextField
                            label="Title"
                            autoComplete="off"
                            error={errors.title && 'Title không được trống'}
                            {...register('title', {required: true})}
                        />

                        <TextField
                            label="Description"
                            autoComplete="off"
                            {...register('description')}
                        />
                    </BlockStack>
                </Card>

                {/* RULES */}
                <Card title="Volume discount rule" sectioned>
                    <BlockStack gap="500">
                        {fields.map((field, index) => {
                            const discountType = watch(`rules.${index}.discountType`);

                            return (
                                <Card
                                    key={field.id}
                                    title={`OPTION ${index + 1}`}
                                    sectioned
                                >
                                    <BlockStack gap="300">
                                        <InlineStack gap="300" wrap={false}>
                                            <TextField
                                                label="Title"
                                                autoComplete="off"
                                                error={
                                                    errors.rules?.[index]?.title &&
                                                    'Title không được trống'
                                                }
                                                {...register(`rules.${index}.title`, {required: true})}
                                            />

                                            <TextField
                                                label="Subtitle"
                                                autoComplete="off"
                                                {...register(`rules.${index}.subtitle`)}
                                            />

                                            <TextField
                                                label="Label (optional)"
                                                autoComplete="off"
                                                {...register(`rules.${index}.label`)}
                                            />
                                        </InlineStack>

                                        {/* QUANTITY / DISCOUNT TYPE / AMOUNT */}
                                        <InlineStack gap="300" wrap={false}>
                                            <TextField
                                                label="Quantity"
                                                type="number"
                                                min={1}
                                                autoComplete="off"
                                                error={
                                                    errors.rules?.[index]?.quantity &&
                                                    'Quantity phải là số và không được trống'
                                                }
                                                {...register(`rules.${index}.quantity`, {
                                                    required: true,
                                                    valueAsNumber: true,
                                                })}
                                            />

                                            <Controller
                                                control={control}
                                                name={`rules.${index}.discountType`}
                                                render={({field}) => (
                                                    <Select
                                                        label="Discount type"
                                                        options={[
                                                            {label: 'None', value: 'none'},
                                                            {label: '% discount', value: 'percent'},
                                                            {label: 'Discount / each', value: 'each'},
                                                        ]}
                                                        {...field}
                                                    />
                                                )}
                                            />

                                            {discountType !== 'none' && (
                                                <TextField
                                                    label="Amount"
                                                    type="number"
                                                    autoComplete="off"
                                                    suffix={discountType === 'percent' ? '%' : '$'}
                                                    error={
                                                        errors.rules?.[index]?.amount &&
                                                        'Amount phải là số và không được trống'
                                                    }
                                                    {...register(`rules.${index}.amount`, {
                                                        required: true,
                                                        valueAsNumber: true,
                                                    })}
                                                />
                                            )}
                                        </InlineStack>

                                        {/* Delete option */}
                                        {fields.length > 1 && (
                                            <Button
                                                destructive
                                                onClick={() => remove(index)}
                                            >
                                                Delete option
                                            </Button>
                                        )}
                                    </BlockStack>
                                </Card>
                            );
                        })}

                        <Button onClick={handleAddOption} fullWidth>
                            Add option
                        </Button>
                    </BlockStack>
                </Card>

                {/* PREVIEW */}
                <Card title="Preview" sectioned>
                    <BlockStack gap="300">
                        <Text as="h3" variant="headingMd">
                            {formTitle || 'Buy more and save'}
                        </Text>
                        <Text>
                            {formDescription || 'Apply for all products in store'}
                        </Text>

                        <Card>
                            <BlockStack gap="200" padding="400">
                                {/* Header row */}
                                <InlineStack gap="400">
                                    <Text variant="bodyStrong">Title</Text>
                                    <Text variant="bodyStrong">Discount Type</Text>
                                    <Text variant="bodyStrong">Quantity</Text>
                                    <Text variant="bodyStrong">Amount</Text>
                                </InlineStack>

                                {/* Data rows */}
                                {rules.map((r, idx) => (
                                    <InlineStack gap="400" key={idx}>
                                        <Text>{r.title || '-'}</Text>
                                        <Text>{mapDiscountTypeLabel(r.discountType)}</Text>
                                        <Text>{r.quantity || '-'}</Text>
                                        <Text>
                                            {r.discountType === 'none'
                                                ? '-'
                                                : r.amount != null && r.amount !== ''
                                                    ? `${r.amount}${
                                                        r.discountType === 'percent' ? '%' : '$'
                                                    }`
                                                    : '-'}
                                        </Text>
                                    </InlineStack>
                                ))}
                            </BlockStack>
                        </Card>
                    </BlockStack>
                </Card>

                {/* SAVE BUTTON */}
                <Button primary onClick={handleSubmit(onSubmit)}>
                    Save
                </Button>
            </BlockStack>
        </Page>
    );
}
